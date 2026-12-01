"""Render the site's low-poly decorations from glTF (.glb) models into transparent WebP images.

Flat lighting per face (the faceted low-poly look), a depth buffer (faces always overlap correctly),
textures sampled per pixel, and 3x supersampling for smooth edges.

Usage (dev-time only; numpy and Pillow never ship to the site):
  py scripts/render_models.py             -> renders every model in MODELS to src/assets/lowpoly/*.webp
  py scripts/render_models.py --preview   -> writes scripts/models/preview-<name>.png: 8 turntable angles,
                                             to pick each model's yaw
Model sources and licenses: scripts/models/CREDITS.md.
"""
import io
import json
import struct
import sys
from pathlib import Path

import numpy as np
from PIL import Image

HERE = Path(__file__).resolve().parent
SOURCES = HERE / "models"
OUT = HERE.parent / "src" / "assets" / "lowpoly"

# name: (output width in px, yaw, pitch, roll) in degrees. Yaw turns the model, pitch tips it toward the viewer.
# Yaws were picked from the --preview turntables.
MODELS = {
    "jet": (1000, 65, 24, -8),
    "drone": (640, 45, 22, 0),
    "satellite": (900, 40, 16, -6),
    "rack": (560, 225, 12, 0),
}


def remove_logo(texture):
    """The rack's side panels carry a hosting company's logo (blue on dark grey). Paint the blue
    out with the panel's own grey so no brand appears on the site. Noted in CREDITS.md."""
    r, g, b = texture[..., 0], texture[..., 1], texture[..., 2]
    blue = (b > r + 0.12) & (b > g + 0.06)
    if blue.any():
        texture[blue] = np.median(texture[~blue], axis=0)
    return texture


TEXTURE_FIXES = {"rack": remove_logo}

# Models rendered as turntable sprite sheets instead of stills: name -> (frame width px, frames).
# The site steps through the frames with CSS (.spin-sprite in index.css), which hardcodes 24 frames.
SPIN = {"drone": (360, 24), "satellite": (480, 24)}

COMPONENT = {5120: np.int8, 5121: np.uint8, 5122: np.int16, 5123: np.uint16, 5125: np.uint32, 5126: np.float32}
WIDTH = {"SCALAR": 1, "VEC2": 2, "VEC3": 3, "VEC4": 4, "MAT4": 16}


# ---------- glTF loading ----------
def load_glb(path):
    data = path.read_bytes()
    magic, version, _ = struct.unpack_from("<4sII", data, 0)
    if magic != b"glTF" or version != 2:
        raise ValueError(f"{path.name}: not a glTF 2.0 binary")
    json_len, _ = struct.unpack_from("<II", data, 12)
    gltf = json.loads(data[20:20 + json_len])
    if gltf.get("extensionsRequired"):
        raise ValueError(f"{path.name}: needs unsupported extensions {gltf['extensionsRequired']}")
    bin_len, _ = struct.unpack_from("<II", data, 20 + json_len)
    start = 28 + json_len
    return gltf, data[start:start + bin_len]


def read_accessor(gltf, binary, index):
    acc = gltf["accessors"][index]
    view = gltf["bufferViews"][acc["bufferView"]]
    dtype = np.dtype(COMPONENT[acc["componentType"]])
    width = WIDTH[acc["type"]]
    item = dtype.itemsize * width
    stride = view.get("byteStride") or item
    start = view.get("byteOffset", 0) + acc.get("byteOffset", 0)
    count = acc["count"]
    raw = np.frombuffer(binary, np.uint8, count=stride * (count - 1) + item, offset=start)
    rows = np.lib.stride_tricks.as_strided(raw, shape=(count, item), strides=(stride, 1))
    values = np.ascontiguousarray(rows).view(dtype).reshape(count, width).astype(np.float64)
    if acc.get("normalized"):
        values /= np.iinfo(dtype).max
    return values


def node_matrix(node):
    if "matrix" in node:
        return np.array(node["matrix"], dtype=np.float64).reshape(4, 4).T  # glTF stores column-major
    x, y, z, w = node.get("rotation", [0, 0, 0, 1])
    rot = np.array([
        [1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)],
        [2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)],
        [2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)],
    ])
    m = np.eye(4)
    m[:3, :3] = rot * np.array(node.get("scale", [1, 1, 1]))
    m[:3, 3] = node.get("translation", [0, 0, 0])
    return m


def linear_to_srgb(c):
    c = np.clip(c, 0, 1)
    return np.where(c <= 0.0031308, 12.92 * c, 1.055 * np.power(c, 1 / 2.4) - 0.055)


def load_triangles(path):
    """World-space triangles with, per triangle: a flat sRGB color, or a texture index plus UVs."""
    gltf, binary = load_glb(path)
    textures = []
    for image in gltf.get("images", []):
        view = gltf["bufferViews"][image["bufferView"]]
        blob = binary[view.get("byteOffset", 0):view.get("byteOffset", 0) + view["byteLength"]]
        textures.append(np.asarray(Image.open(io.BytesIO(blob)).convert("RGB"), dtype=np.float64) / 255)
    tex_of = [gltf["textures"][t]["source"] for t in range(len(gltf.get("textures", [])))]

    pos, color, tex, uv = [], [], [], []

    def visit(node_index, parent):
        node = gltf["nodes"][node_index]
        world = parent @ node_matrix(node)
        if "mesh" in node:
            for prim in gltf["meshes"][node["mesh"]]["primitives"]:
                if prim.get("mode", 4) != 4:
                    continue  # only triangle lists
                p = read_accessor(gltf, binary, prim["attributes"]["POSITION"])
                p = (np.c_[p, np.ones(len(p))] @ world.T)[:, :3]
                idx = (read_accessor(gltf, binary, prim["indices"]).astype(int).ravel()
                       if "indices" in prim else np.arange(len(p)))
                tris = idx.reshape(-1, 3)
                mat = gltf["materials"][prim["material"]] if "material" in prim else {}
                pbr = mat.get("pbrMetallicRoughness", {})
                factor = linear_to_srgb(np.array(pbr.get("baseColorFactor", [1, 1, 1, 1])[:3]))
                texture = pbr.get("baseColorTexture")
                pos.append(p[tris])
                color.append(np.tile(factor, (len(tris), 1)))
                if texture and "TEXCOORD_0" in prim["attributes"]:
                    uvs = read_accessor(gltf, binary, prim["attributes"]["TEXCOORD_0"])
                    tex.append(np.full(len(tris), tex_of[texture["index"]]))
                    uv.append(uvs[tris])
                else:
                    tex.append(np.full(len(tris), -1))
                    uv.append(np.zeros((len(tris), 3, 2)))
        for child in node.get("children", []):
            visit(child, world)

    scene = gltf["scenes"][gltf.get("scene", 0)]
    for root in scene["nodes"]:
        visit(root, np.eye(4))
    return np.concatenate(pos), np.concatenate(color), np.concatenate(tex), np.concatenate(uv), textures


# ---------- rendering ----------
def rotation(yaw, pitch, roll):
    a, b, c = np.radians([yaw, pitch, roll])
    ry = np.array([[np.cos(a), 0, np.sin(a)], [0, 1, 0], [-np.sin(a), 0, np.cos(a)]])
    rx = np.array([[1, 0, 0], [0, np.cos(b), -np.sin(b)], [0, np.sin(b), np.cos(b)]])
    rz = np.array([[np.cos(c), -np.sin(c), 0], [np.sin(c), np.cos(c), 0], [0, 0, 1]])
    return rz @ rx @ ry


def projected_bounds(pos, yaw, pitch, roll):
    v = pos @ rotation(yaw, pitch, roll).T
    flat = v[..., :2].reshape(-1, 2)
    return flat.min(0), flat.max(0)


def render(model, width, yaw, pitch, roll, supersample=3, bounds=None):
    """bounds=(lo, hi) fixes the framing (spin frames must all share one); otherwise the image is cropped tight."""
    pos, color, tex, uv, textures = model
    v = pos @ rotation(yaw, pitch, roll).T  # view space: x right, y up, z toward the viewer

    # Flat lighting per face: a warm key light from the upper left and a cool fill from the right.
    n = np.cross(v[:, 1] - v[:, 0], v[:, 2] - v[:, 0])
    n /= np.linalg.norm(n, axis=1, keepdims=True) + 1e-12
    n[n[:, 2] < 0] *= -1  # two-sided: always face the viewer
    key = np.array([-0.45, 0.7, 0.55]) / np.linalg.norm([-0.45, 0.7, 0.55])
    fill = np.array([0.7, -0.1, 0.7]) / np.linalg.norm([0.7, -0.1, 0.7])
    half = (key + np.array([0, 0, 1])) / np.linalg.norm(key + np.array([0, 0, 1]))
    shade = 0.38 + 0.62 * np.clip(n @ key, 0, None) + 0.18 * np.clip(n @ fill, 0, None)
    spec = 0.22 * np.clip(n @ half, 0, None) ** 30

    # Fit the model into the image with a small margin.
    lo, hi = bounds if bounds is not None else projected_bounds(pos, yaw, pitch, roll)
    span = hi - lo
    size_w = width * supersample
    scale = size_w * 0.94 / span[0]
    size_h = int(span[1] * scale / 0.94) + 2
    px = (v[..., 0] - lo[0]) * scale + size_w * 0.03
    py = (hi[1] - v[..., 1]) * scale + size_h * 0.03
    size_h = int(size_h * 1.06)

    rgb = np.zeros((size_h, size_w, 3))
    alpha = np.zeros((size_h, size_w))
    depth = np.full((size_h, size_w), -np.inf)

    for t in range(len(v)):
        x0, y0, z0 = px[t, 0], py[t, 0], v[t, 0, 2]
        x1, y1, z1 = px[t, 1], py[t, 1], v[t, 1, 2]
        x2, y2, z2 = px[t, 2], py[t, 2], v[t, 2, 2]
        area = (x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0)
        if abs(area) < 1e-9:
            continue
        xa, xb = max(int(min(x0, x1, x2)), 0), min(int(max(x0, x1, x2)) + 1, size_w)
        ya, yb = max(int(min(y0, y1, y2)), 0), min(int(max(y0, y1, y2)) + 1, size_h)
        if xa >= xb or ya >= yb:
            continue
        gx, gy = np.meshgrid(np.arange(xa, xb) + 0.5, np.arange(ya, yb) + 0.5)
        w0 = ((x1 - gx) * (y2 - gy) - (x2 - gx) * (y1 - gy)) / area
        w1 = ((x2 - gx) * (y0 - gy) - (x0 - gx) * (y2 - gy)) / area
        w2 = 1 - w0 - w1
        inside = (w0 >= 0) & (w1 >= 0) & (w2 >= 0)
        z = w0 * z0 + w1 * z1 + w2 * z2
        region = depth[ya:yb, xa:xb]
        hit = inside & (z > region)
        if not hit.any():
            continue
        region[hit] = z[hit]
        if tex[t] >= 0:  # textured face: sample per pixel (affine UVs are exact for orthographic views)
            image = textures[tex[t]]
            u = (w0 * uv[t, 0, 0] + w1 * uv[t, 1, 0] + w2 * uv[t, 2, 0])[hit] % 1.0
            w = (w0 * uv[t, 0, 1] + w1 * uv[t, 1, 1] + w2 * uv[t, 2, 1])[hit] % 1.0
            texel = image[(w * (image.shape[0] - 1)).astype(int), (u * (image.shape[1] - 1)).astype(int)]
            base = texel * color[t]
        else:
            base = color[t]
        rgb[ya:yb, xa:xb][hit] = np.clip(base * shade[t] + spec[t], 0, 1)
        alpha[ya:yb, xa:xb][hit] = 1.0

    img = Image.fromarray(np.dstack([rgb * 255, alpha * 255]).astype(np.uint8), "RGBA")
    if bounds is None:
        img = img.crop(img.getbbox())
    # Downscale with premultiplied alpha, so edges do not get dark fringes.
    out_w = width
    out_h = max(1, round(img.height * width / img.width))
    return img.convert("RGBa").resize((out_w, out_h), Image.LANCZOS).convert("RGBA")


def spin_sheet(model, frame_width, frames, yaw, pitch, roll):
    """A turntable sprite: `frames` views 360/frames degrees apart, side by side, all framed alike.
    Frame 0 is the model's chosen angle, so it doubles as the still image under reduced motion."""
    angles = [yaw + 360 * i / frames for i in range(frames)]
    all_bounds = [projected_bounds(model[0], a, pitch, roll) for a in angles]
    bounds = (np.min([b[0] for b in all_bounds], axis=0), np.max([b[1] for b in all_bounds], axis=0))
    shots = [render(model, frame_width, a, pitch, roll, supersample=2, bounds=bounds) for a in angles]
    sheet = Image.new("RGBA", (frame_width * frames, shots[0].height))
    for i, shot in enumerate(shots):
        assert shot.size == shots[0].size  # self-check: every frame has the same size
        sheet.alpha_composite(shot, (i * frame_width, 0))
    return sheet


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    preview = "--preview" in sys.argv
    for name, (width, yaw, pitch, roll) in MODELS.items():
        model = load_triangles(SOURCES / f"{name}.glb")
        if name in TEXTURE_FIXES:
            model[4][:] = [TEXTURE_FIXES[name](t) for t in model[4]]
        if name in SPIN and not preview:
            frame_width, frames = SPIN[name]
            sheet = spin_sheet(model, frame_width, frames, yaw, pitch, roll)
            target = OUT / f"{name}-spin.webp"
            sheet.save(target, "WEBP", quality=82, method=6)
            print(f"{name}-spin.webp: {frames} frames of {frame_width}x{sheet.height}, {target.stat().st_size // 1024} KB")
            continue
        if preview:
            shots = [render(model, 300, angle, pitch, roll, supersample=2) for angle in range(0, 360, 45)]
            sheet = Image.new("RGBA", (4 * 310, 2 * 310), (200, 225, 255, 255))
            for i, shot in enumerate(shots):
                shot.thumbnail((300, 300))
                sheet.alpha_composite(shot, ((i % 4) * 310 + 5, (i // 4) * 310 + 5))
            sheet.save(SOURCES / f"preview-{name}.png")
            print(f"preview-{name}.png: yaw 0,45,...,315 (left to right, top to bottom)")
            continue
        img = render(model, width, yaw, pitch, roll)
        assert img.getbbox() is not None, f"{name}: rendered empty"  # self-check: the model is visible
        target = OUT / f"{name}.webp"
        img.save(target, "WEBP", quality=88, method=6)
        print(f"{name}.webp: {len(model[0])} triangles -> {img.width}x{img.height}, {target.stat().st_size // 1024} KB")


if __name__ == "__main__":
    main()
