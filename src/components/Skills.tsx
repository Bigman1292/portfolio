import Section from './Section'

// From the résumé's Technical Skills section, plus AWS and GitHub Actions from building this site.
const groups = [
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

function Skills() {
  return (
    <Section id="skills" title="Skills">
      {/* One group after another (right rail), skills as glossy pills. */}
      <div className="space-y-5">
        {groups.map((group) => (
          <div key={group.name}>
            <h3 className="font-display text-xs font-bold tracking-wider uppercase">{group.name}</h3>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {group.skills.map((skill) => (
                <li key={skill} className="y2k-pill">
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}

export default Skills
