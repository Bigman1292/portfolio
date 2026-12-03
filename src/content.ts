// The text shown on the site. Both versions (src/components and src/fun) read it from here, so they never disagree.
import aPlus from './assets/certs/comptia-a-plus.png'
import networkPlus from './assets/certs/comptia-network-plus.png'
import securityPlus from './assets/certs/comptia-security-plus.png'

export type Row = { name: string; detail?: string; logo?: string }

export const certifications: Row[] = [
  { name: 'Security+', detail: 'CompTIA SY0-701', logo: securityPlus },
  { name: 'Network+', detail: 'CompTIA', logo: networkPlus },
  { name: 'A+', detail: 'CompTIA', logo: aPlus },
  { name: 'GFACT', detail: 'GIAC, Foundational Cybersecurity Technologies' },
]

export const awards: Row[] = [
  { name: 'CyberPatriot', detail: 'Gold Tier' },
  { name: 'SANS National Cyber Scholar' },
  { name: 'CyberStart America', detail: 'Bronze Award' },
]

export const jobs = [
  {
    role: 'IT Support Intern',
    org: 'Tech For Troops',
    location: 'Richmond, VA',
    dates: 'Summer 2023',
    points: [
      'Triaged and diagnosed 500+ donated laptops for hardware and software faults as a member of the OS deployment team.',
      'Deployed Windows 10 across the triaged machines using PXE network imaging.',
      'Prepared refurbished systems for redistribution to veterans in need.',
    ],
  },
  {
    role: 'Donation Assistant',
    org: 'Goodwill of Central & Coastal Virginia',
    location: 'Chester, VA',
    dates: 'Apr 2022 – May 2024',
    points: [
      'Reconciled register cash drawers at close, verifying about $5,000 in daily receipts against sales reports.',
      'Secured end-of-day cash deposits in the store safe, following established cash-handling procedures.',
      'Processed donations and supported daily store operations, working 22+ hours per week as a full-time student.',
    ],
  },
]

// From the résumé's Technical Skills section, plus AWS and GitHub Actions from building this site.
export const skillGroups = [
  {
    name: 'Networking',
    skills: ['IPv4/IPv6 subnetting', 'Routing and switching', 'VLANs', 'DNS', 'DHCP', 'TCP/IP', 'Cisco IOS'],
  },
  {
    name: 'Security',
    skills: ['Device hardening', 'Applied cryptography (Ed25519)', 'Wireshark', 'Nmap', 'Wazuh SIEM', 'MITRE ATT&CK'],
  },
  {
    name: 'Systems and programming',
    skills: ['Windows administration', 'Linux administration', 'VMware', 'Kali Linux', 'Ubuntu Server', 'PXE imaging', 'AWS', 'GitHub Actions', 'Python', 'Go', 'Java', 'MySQL'],
  },
  {
    name: 'Hardware and embedded',
    skills: ['ESP32-S3 (GPIO, I²C, ADC)', 'Circuit wiring from datasheets', 'Soldering', 'Multimeter troubleshooting', 'Breadboard prototyping', 'Sensor calibration', 'Hardware assembly'],
  },
]

// text: the pieces a long address may be split between lines (see <wbr> below).
export const contacts = [
  { label: 'School email', text: ['nherna8', '@gmu.edu'], href: 'mailto:nherna8@gmu.edu' },
  {
    label: 'Personal email',
    text: ['nickpatrickhernandez2918', '@gmail.com'],
    href: 'mailto:nickpatrickhernandez2918@gmail.com',
  },
  {
    label: 'LinkedIn',
    text: ['linkedin.com/in/', 'nicholasphernandez'],
    href: 'https://www.linkedin.com/in/nicholasphernandez/',
  },
  { label: 'GitHub', text: ['github.com/', 'Bigman1292'], href: 'https://github.com/Bigman1292' },
]
