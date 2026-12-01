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
      {/* Group name in the left column, skills on the right: same grid as Projects. */}
      <div className="divide-y-2 divide-border border-y-2 border-border">
        {groups.map((group) => (
          <div key={group.name} className="reveal grid gap-x-10 gap-y-2 py-6 md:grid-cols-4">
            <h3 className="font-black uppercase">{group.name}</h3>
            <ul className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-sm md:col-span-3">
              {group.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}

export default Skills
