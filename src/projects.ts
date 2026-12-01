import bench from './assets/infrasentry/bench.webp';
import benchThumb from './assets/infrasentry/bench-thumb.webp';
import breadboard from './assets/infrasentry/breadboard.webp';
import breadboardThumb from './assets/infrasentry/breadboard-thumb.webp';
import pcb from './assets/infrasentry/pcb.webp';
import pcbThumb from './assets/infrasentry/pcb-thumb.webp';
import serial from './assets/infrasentry/serial.webp';
import serialThumb from './assets/infrasentry/serial-thumb.webp';
import boss from './assets/game-server/boss.webp';

export type FlowStep = { label: string; detail?: string; planned?: boolean };
export type Flow = { title: string; steps: FlowStep[] };
// width/height are the thumb file's real pixel size, so the browser reserves the right space (no layout shift).
export type PatchIcon = 'shield' | 'cloud' | 'server' | 'target' | 'network';
// Mission patch (MissionPatch.tsx): short name on the top arc, motto on the bottom arc, icon in the middle.
export type Patch = { name: string; motto: string; icon: PatchIcon };
export type ProjectImage = { thumb: string; full: string; width: number; height: number; alt: string; caption: string };

export type Project = {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  status: 'complete' | 'in-progress';
  patch: Patch;
  githubUrl?: string;
  liveUrl?: string;
  architecture?: Flow[];
  images?: ProjectImage[];
}

export const projects: Project[] = [
  {
    id: 'infrasentry',
    patch: { name: 'InfraSentry', motto: 'Signed · Verified', icon: 'shield' },
    title: 'InfraSentry',
    // Built vs planned follows the repo's docs/portfolio/diagram.mmd.
    description: 'Secure infrastructure monitoring for server racks. Temperature, humidity, water-leak, door/tamper, and motion sensors are wired and bench-verified on an ESP32-S3. A Go message layer handles Ed25519 signing and verification with replay protection (verified with about 4.9 million fuzz inputs), and the ingest gateway built on it rejects bad messages and fails closed. Next: signing in firmware, TimescaleDB storage, anomaly detection, and alerts.',
    technologies: ['ESP32-S3', 'Go', 'Ed25519', 'Fuzz testing', 'STRIDE', 'KiCad'],
    status: 'in-progress',
    images: [
      {
        thumb: benchThumb,
        full: bench,
        width: 640,
        height: 480,
        alt: 'ESP32-S3 on a breadboard wired to a temperature and humidity sensor, a water sensor, a magnetic door switch, and a motion sensor, each labeled by hand',
        caption: 'Bench build with all four sensors',
      },
      {
        thumb: breadboardThumb,
        full: breadboard,
        width: 480,
        height: 640,
        alt: 'ESP32-S3 development board and SHT31 temperature and humidity sensor wired on a breadboard',
        caption: 'ESP32-S3 and SHT31 wiring',
      },
      {
        thumb: serialThumb,
        full: serial,
        width: 640,
        height: 480,
        alt: 'Serial monitor showing the board boot log, "SHT31 ready", and temperature and humidity readings',
        caption: 'Bench-verified sensor output',
      },
      {
        thumb: pcbThumb,
        full: pcb,
        width: 629,
        height: 480,
        alt: 'KiCad 3D render of the InfraSentry carrier PCB, version 1, with ESP32 headers, sensor connectors, and test points',
        caption: 'Carrier PCB (KiCad render)',
      },
    ],
    architecture: [
      {
        title: 'Data flow',
        steps: [
          { label: 'ESP32-S3 + sensors', detail: 'SHT31, reed switch, PIR motion, water leak; bench-verified' },
          { label: 'Firmware signing', detail: 'Ed25519 signature, sequence number, NTP time', planned: true },
          { label: 'Go ingest gateway', detail: '4 KiB body cap, Ed25519 verify, replay check (sequence + timestamp), range policy; rejects fail closed' },
          { label: 'TimescaleDB', detail: 'Time-series storage', planned: true },
          { label: 'Anomaly detection', detail: 'z-score per sensor', planned: true },
          { label: 'Grafana and Discord', detail: 'Dashboards and alerts', planned: true },
        ],
      },
    ],
  },
  {
    id: 'portfolio-site',
    patch: { name: 'Portfolio', motto: 'No stored keys', icon: 'cloud' },
    title: 'Portfolio Website on AWS',
    description: 'A static React and TypeScript site served from a private S3 bucket through CloudFront, with Route 53 DNS and AWS WAF. GitHub Actions deploys it with short-lived OIDC credentials instead of stored access keys, and strict security headers include a Content Security Policy.',
    technologies: ['React', 'TypeScript', 'Amazon S3', 'CloudFront', 'GitHub Actions', 'OIDC'],
    status: 'in-progress',
    architecture: [
      {
        title: 'Serving a visitor',
        steps: [
          { label: 'Visitor’s browser' },
          { label: 'Route 53', detail: 'DNS for the domain' },
          { label: 'CloudFront + AWS WAF', detail: 'HTTPS, firewall rules, security headers' },
          { label: 'Origin Access Control', detail: 'Only CloudFront can read the bucket' },
          { label: 'Private S3 bucket', detail: 'Block Public Access on' },
        ],
      },
      {
        title: 'Deploying a change',
        steps: [
          { label: 'Push to main on GitHub' },
          { label: 'GitHub Actions', detail: 'Install and build' },
          { label: 'OIDC to AWS STS', detail: 'Trades a GitHub token for short-lived role credentials (main branch only)' },
          { label: 'S3 sync + CloudFront invalidation', detail: 'Upload the build, then clear the cache' },
        ],
      },
    ],
  },
  {
    id: 'game-server',
    patch: { name: 'Game server', motto: '500+ users', icon: 'server' },
    title: 'Multiplayer Game Server',
    description: 'Administer a Linux-hosted PaperMC server for more than 500 unique users, managing plugins, permissions, and access control. Wrote custom Java plugins backed by MySQL, and resolved latency spikes of up to 5,000 ms using the Spark profiler.',
    technologies: ['Java', 'MySQL', 'PaperMC', 'Linux', 'Spark profiler'],
    status: 'complete',
    images: [
      {
        // Small source (802px wide), so one file serves as both thumbnail and full size.
        thumb: boss,
        full: boss,
        width: 802,
        height: 430,
        alt: 'In-game screenshot of a custom boss fight on the server, with a player stats sidebar and a chat message confirming a plugin command gave out a boss egg',
        caption: 'Custom boss event and stats sidebar from my Java plugins',
      },
    ],
  },
  {
    id: 'cyber-lab',
    patch: { name: 'Home lab', motto: 'Recon · Detect', icon: 'target' },
    title: 'Cybersecurity Home Lab',
    description: 'Two-VM VMware lab (Kali Linux attacker, Ubuntu Server target) on an isolated subnet for reconnaissance and traffic analysis with Nmap and Wireshark. Deployed a Wazuh SIEM and built an SSH brute-force detection mapped to MITRE ATT&CK T1110.',
    technologies: ['VMware', 'Kali Linux', 'Nmap', 'Wireshark', 'Wazuh', 'MITRE ATT&CK'],
    status: 'in-progress',
  },
  {
    id: 'cisco-lab',
    patch: { name: 'Cisco labs', motto: 'Route · Switch', icon: 'network' },
    title: 'Cisco Networking Labs',
    description: 'Two years of Cisco Networking Academy labs (2022–2024) on physical Cisco IOS switches and routers and in Packet Tracer: VLANs, 802.1Q trunking, STP, static routing, NAT, ACLs, DHCP, and DNS. Hardened management access by replacing Telnet with SSH, and earned 14 dual-enrollment college credits.',
    technologies: ['Cisco IOS', 'Packet Tracer', 'VLANs', 'NAT', 'ACLs', 'SSH'],
    status: 'complete',
  },
];
