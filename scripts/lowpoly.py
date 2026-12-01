"""Low-poly 3D renders for the site's decorations, written as flat-shaded SVG (no dependencies).

Each model is a small hand-built mesh (x forward, y up, z right). The renderer rotates it, lights each face
(ambient + diffuse + a little specular), sorts faces back to front (painter's algorithm), and writes SVG polygons.
Faces are lit two-sided, so polygon winding does not matter.

Usage: py scripts/lowpoly.py            -> writes src/assets/lowpoly/*.svg
"""
import math
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "src" / "assets" / "lowpoly"


# ---------- vector helpers ----------
def sub(a, b): return (a[0] - b[0], a[1] - b[1], a[2] - b[2])
def dot(a, b): return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
def cross(a, b): return (a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0])
def norm(a):
    n = math.sqrt(dot(a, a)) or 1.0
    return (a[0] / n, a[1] / n, a[2] / n)


def rot_x(p, a):
    c, s = math.cos(a), math.sin(a)
    return (p[0], p[1] * c - p[2] * s, p[1] * s + p[2] * c)
def rot_y(p, a):
    c, s = math.cos(a), math.sin(a)
    return (p[0] * c + p[2] * s, p[1], -p[0] * s + p[2] * c)
def rot_z(p, a):
    c, s = math.cos(a), math.sin(a)
    return (p[0] * c - p[1] * s, p[0] * s + p[1] * c, p[2])


def hex_rgb(h): return tuple(int(h[i:i + 2], 16) / 255 for i in (1, 3, 5))


# ---------- mesh building ----------
class Mesh:
    def __init__(self):
        self.verts, self.faces = [], []  # faces: (vertex indices, color, opacity)

    def add(self, pts, color, opacity=1.0):
        base = len(self.verts)
        self.verts.extend(pts)
        self.faces.append((list(range(base, base + len(pts))), color, opacity))

    def loft(self, rings, color, cap_start=True, cap_end=True):
        """Connect consecutive rings (same point count) with quads. A ring of one point is a tip."""
        for r0, r1 in zip(rings, rings[1:]):
            n = max(len(r0), len(r1))
            for i in range(n):
                a0, a1 = r0[i % len(r0)], r0[(i + 1) % len(r0)]
                b0, b1 = r1[i % len(r1)], r1[(i + 1) % len(r1)]
                pts = [a0, a1, b1, b0] if len(r0) > 1 and len(r1) > 1 else ([a0, a1, b0] if len(r1) == 1 else [a0, b1, b0])
                self.add(pts, color)
        if cap_start and len(rings[0]) > 2:
            self.add(rings[0], color)
        if cap_end and len(rings[-1]) > 2:
            self.add(rings[-1], color)

    def slab(self, outline, thickness, color, axis="y", transform=None):
        """Extrude a flat outline (list of (u, v)) into a thin solid. axis: the thickness direction."""
        t = thickness / 2
        def place(u, v, w):
            p = {"y": (u, w, v), "z": (u, v, w), "x": (w, u, v)}[axis]
            return transform(p) if transform else p
        top = [place(u, v, t) for u, v in outline]
        bottom = [place(u, v, -t) for u, v in outline]
        self.add(top, color)
        self.add(bottom, color)
        for i in range(len(outline)):
            j = (i + 1) % len(outline)
            self.add([top[i], top[j], bottom[j], bottom[i]], color)

    def box(self, center, size, color, yaw=0.0, opacity=1.0):
        cx, cy, cz = center
        sx, sy, sz = (s / 2 for s in size)
        corners = [(x, y, z) for x in (-sx, sx) for y in (-sy, sy) for z in (-sz, sz)]
        p = [rot_y(c, yaw) for c in corners]
        p = [(x + cx, y + cy, z + cz) for x, y, z in p]
        for quad in ((0, 1, 3, 2), (4, 5, 7, 6), (0, 1, 5, 4), (2, 3, 7, 6), (0, 2, 6, 4), (1, 3, 7, 5)):
            self.add([p[i] for i in quad], color, opacity)

    def cylinder(self, center, radius, height, color, sides=6, opacity=1.0):
        cx, cy, cz = center
        ring = lambda y: [(cx + radius * math.cos(2 * math.pi * k / sides), y, cz + radius * math.sin(2 * math.pi * k / sides)) for k in range(sides)]
        bottom, top = ring(cy - height / 2), ring(cy + height / 2)
        self.add(top, color, opacity)
        self.add(bottom, color, opacity)
        for k in range(sides):
            j = (k + 1) % sides
            self.add([bottom[k], bottom[j], top[j], top[k]], color, opacity)


def ring_x(x, w, h, yc=0.0, sides=8):
    """Cross-section ring at station x (an ellipse-ish polygon in the y-z plane)."""
    return [(x, yc + h * math.sin(2 * math.pi * k / sides), w * math.cos(2 * math.pi * k / sides)) for k in range(sides)]


# ---------- models ----------
SILVER, STEEL, BLUE, CYAN, DARK = "#d4deee", "#b3c2da", "#2f6bff", "#4fd8ff", "#3b4457"


def jet():
    m = Mesh()
    body = [[(5.4, 0.0, 0.0)], ring_x(4.3, 0.26, 0.24), ring_x(2.9, 0.55, 0.44, 0.05), ring_x(1.0, 0.78, 0.55, 0.05),
            ring_x(-1.5, 0.82, 0.5), ring_x(-3.4, 0.6, 0.42)]
    m.loft(body, SILVER, cap_end=False)
    m.loft([ring_x(-3.4, 0.6, 0.42), ring_x(-4.0, 0.46, 0.34)], DARK)  # engine nozzle
    m.loft([[(3.5, 0.42, 0.0)], ring_x(2.6, 0.28, 0.26, 0.52, 6), ring_x(1.5, 0.3, 0.3, 0.58, 6), [(0.6, 0.42, 0.0)]], CYAN)  # canopy
    for side in (1, -1):
        m.slab([(1.2, 0.7 * side), (-1.9, 3.7 * side), (-2.55, 3.7 * side), (-2.6, 0.7 * side)], 0.1, STEEL)  # delta wing
        m.slab([(-2.6, 0.55 * side), (-3.6, 1.9 * side), (-3.95, 1.9 * side), (-3.95, 0.55 * side)], 0.06, STEEL)  # tailplane
        def fin(p, s=side):
            # Cant the fin 18 degrees outward around its base line, then move it to the side of the spine.
            q = rot_x((p[0], p[1] - 0.35, p[2]), math.radians(18) * s)
            return (q[0], q[1] + 0.35, q[2] + 0.45 * s)
        m.slab([(-1.9, 0.35), (-3.0, 2.0), (-3.5, 2.0), (-3.65, 0.35)], 0.07, BLUE, axis="z", transform=fin)  # canted fins
    return m


def satellite():
    m = Mesh()
    m.box((0, 0, 0), (1.3, 1.4, 1.3), "#e0b43a")  # gold-foil bus
    m.box((0, 0.75, 0), (0.7, 0.12, 0.7), SILVER)
    for side in (1, -1):
        m.box((side * 0.95, 0, 0), (0.6, 0.08, 0.08), SILVER)  # strut
        for i in range(3):
            m.box((side * (1.85 + i * 1.12), 0, 0), (1.04, 0.05, 1.6), "#1e3a8a")  # solar panels
    rim = [(0.75 * math.cos(2 * math.pi * k / 10), 1.2, 0.75 * math.sin(2 * math.pi * k / 10)) for k in range(10)]
    apex = (0.0, 0.82, 0.0)  # dish sits on the top plate
    for k in range(10):
        m.add([apex, rim[k], rim[(k + 1) % 10]], "#eef3fb")  # dish
    m.box((0, 1.3, 0), (0.06, 0.7, 0.06), SILVER)  # feed boom
    m.box((0, 1.65, 0), (0.18, 0.12, 0.18), CYAN)
    return m


def drone():
    m = Mesh()
    body =[[(0.75 * math.cos(2 * math.pi * k / 8 + math.pi / 8), y, 0.75 * math.sin(2 * math.pi * k / 8 + math.pi / 8)) for k in range(8)] for y in (-0.18, 0.18)]
    m.loft(body, "#e8eef8")
    m.loft([body[1], [(0.0, 0.5, 0.0)]], BLUE, cap_start=False)  # dome
    for k in range(4):
        a = math.pi / 4 + k * math.pi / 2
        m.box((1.05 * math.cos(a), 0.0, 1.05 * math.sin(a)), (1.6, 0.12, 0.16), STEEL, yaw=-a)  # arm
        mx, mz = 1.85 * math.cos(a), 1.85 * math.sin(a)
        m.cylinder((mx, 0.12, mz), 0.2, 0.3, DARK)  # motor
        m.cylinder((mx, 0.32, mz), 0.8, 0.02, CYAN, sides=8, opacity=0.45)  # rotor disc
    m.box((0.75, -0.3, 0), (0.3, 0.25, 0.3), DARK)  # camera
    m.box((0.92, -0.3, 0), (0.06, 0.14, 0.14), CYAN)  # lens
    return m


def chip():
    m = Mesh()
    m.box((0, -0.1, 0), (4.0, 0.12, 4.0), "#1e3a8a")  # PCB
    m.box((0, 0.15, 0), (2.2, 0.38, 2.2), "#1f2533")  # package
    m.box((0, 0.35, 0), (1.3, 0.03, 1.3), "#2b3447")  # die window
    for i in range(7):
        off = -0.9 + i * 0.3
        for x, z, yaw in ((off, 1.25, 0), (off, -1.25, 0), (1.25, off, math.pi / 2), (-1.25, off, math.pi / 2)):
            m.box((x, 0.02, z), (0.12, 0.08, 0.36), "#cfd8e6", yaw=yaw)  # pins
    for x, z in ((1.6, 1.6), (-1.6, -1.6), (1.6, -1.6)):
        m.cylinder((x, 0.0, z), 0.14, 0.12, "#cfd8e6")  # pads
    m.box((-1.55, 0.05, 1.55), (0.35, 0.2, 0.22), CYAN)  # LED
    return m


# ---------- renderer ----------
def render(mesh, out, yaw, tilt, elevation, size=600, light=(-0.45, 0.75, 0.55)):
    L = norm(light)
    H = norm((L[0], L[1], L[2] + 1))  # half vector with the viewer at +z
    def view(p):
        return rot_x(rot_z(rot_y(p, yaw), tilt), elevation)
    tv = [view(p) for p in mesh.verts]
    drawn = []
    for idx, color, opacity in mesh.faces:
        pts = [tv[i] for i in idx]
        n = (0.0, 0.0, 0.0)
        for a, b in zip(pts, pts[1:] + pts[:1]):  # Newell's method: robust normal for any polygon
            n = (n[0] + (a[1] - b[1]) * (a[2] + b[2]), n[1] + (a[2] - b[2]) * (a[0] + b[0]), n[2] + (a[0] - b[0]) * (a[1] + b[1]))
        n = norm(n)
        if n[2] < 0:
            n = (-n[0], -n[1], -n[2])  # two-sided lighting
        diffuse = max(0.0, dot(n, L))
        spec = max(0.0, dot(n, H)) ** 24 * 0.35
        r, g, b = hex_rgb(color)
        shade = 0.42 + 0.72 * diffuse
        rgb = [min(1.0, c * shade + spec) for c in (r, g, b)]
        depth = sum(p[2] for p in pts) / len(pts)
        drawn.append((depth, pts, rgb, opacity))
    drawn.sort(key=lambda d: d[0])
    xs = [p[0] for p in tv]
    ys = [p[1] for p in tv]
    span = max(max(xs) - min(xs), max(ys) - min(ys))
    scale = size * 0.92 / span
    ox = size / 2 - scale * (max(xs) + min(xs)) / 2
    oy = size / 2 + scale * (max(ys) + min(ys)) / 2
    w = round(scale * (max(xs) - min(xs)) + size * 0.08)
    h = round(scale * (max(ys) - min(ys)) + size * 0.08)
    dx, dy = (size - w) / 2, (size - h) / 2
    polys = []
    for _, pts, rgb, opacity in drawn:
        coords = " ".join(f"{ox + scale * x - dx:.1f},{oy - scale * y - dy:.1f}" for x, y, _ in pts)
        hexcol = "#" + "".join(f"{round(c * 255):02x}" for c in rgb)
        op = f' fill-opacity="{opacity}"' if opacity < 1 else ""
        polys.append(f'<polygon points="{coords}" fill="{hexcol}" stroke="{hexcol}"{op}/>')
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}">'
           f'<g stroke-width="0.6" stroke-linejoin="round">{"".join(polys)}</g></svg>\n')
    out.write_text(svg, encoding="utf-8")
    return len(mesh.faces), w, h


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    models = {
        "jet": (jet(), dict(yaw=math.radians(-35), tilt=math.radians(28), elevation=math.radians(30))),
        "satellite": (satellite(), dict(yaw=math.radians(30), tilt=math.radians(-12), elevation=math.radians(22))),
        "drone": (drone(), dict(yaw=math.radians(20), tilt=math.radians(-8), elevation=math.radians(28))),
        "chip": (chip(), dict(yaw=math.radians(35), tilt=0.0, elevation=math.radians(38))),
    }
    for name, (mesh, view_args) in models.items():
        faces, w, h = render(mesh, OUT / f"{name}.svg", **view_args)
        assert faces > 20 and w > 0 and h > 0, name  # self-check: every model produced real geometry
        print(f"{name}.svg: {faces} faces, {w}x{h}")
