import Section from './Section'

// From the résumé's Technical Skills section. Add cloud skills (AWS, GitHub Actions) once this site is deployed.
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
    skills: ['Windows administration', 'Linux administration', 'VMware', 'Kali Linux', 'Ubuntu Server', 'PXE imaging', 'Python', 'Go', 'Java', 'MySQL'],
  },
  {
    name: 'Hardware and embedded',
    skills: ['ESP32-S3 (GPIO, I²C, ADC)', 'Circuit wiring from datasheets', 'Soldering', 'Multimeter troubleshooting', 'Breadboard prototyping', 'Sensor calibration', 'Hardware assembly'],
  },
]

function Skills() {
  return (
    <Section id="skills" title="Skills">
      {/* One frosted panel per group, skills as glossy pills. */}
      <div className="grid gap-6 sm:grid-cols-2">
        {groups.map((group) => (
          <div key={group.name} className="reveal y2k-panel p-6">
            <h3 className="font-display text-sm font-bold tracking-wider uppercase">{group.name}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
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
