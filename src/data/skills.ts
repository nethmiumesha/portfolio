import { SkillCategory } from '../types/portfolio';

export const skillsData: SkillCategory[] = [
  {
    id: 'frontend',
    name: 'Frontend Engineering',
    iconName: 'Layout',
    description: 'Modern, responsive, accessible web interfaces and component systems.',
    skills: [
      { name: 'React', level: 'Advanced', highlight: true },
      { name: 'Angular', level: 'Proficient' },
      { name: 'HTML5', level: 'Advanced' },
      { name: 'CSS3 / Modern CSS', level: 'Advanced' },
      { name: 'Tailwind CSS', level: 'Advanced', highlight: true },
      { name: 'TypeScript', level: 'Advanced', highlight: true },
      { name: 'JavaScript (ES6+)', level: 'Advanced' }
    ]
  },
  {
    id: 'backend',
    name: 'Backend & Systems',
    iconName: 'Server',
    description: 'Scalable server-side architectures, microservices, and secure APIs.',
    skills: [
      { name: 'Java', level: 'Advanced', highlight: true },
      { name: 'Spring Boot', level: 'Advanced', highlight: true },
      { name: 'Go (Golang)', level: 'Proficient', highlight: true },
      { name: 'REST APIs', level: 'Advanced', highlight: true },
      { name: 'ISO 8583 (jPOS)', level: 'Advanced', highlight: true },
      { name: 'WebSockets', level: 'Proficient' },
      { name: 'Microservices', level: 'Proficient' },
      { name: 'TCP/IP Sockets', level: 'Proficient' }
    ]
  },
  {
    id: 'mobile',
    name: 'Mobile & POS Systems',
    iconName: 'Smartphone',
    description: 'Cross-platform mobile apps and commercial SmartPOS hardware platforms.',
    skills: [
      { name: 'Android Development', level: 'Advanced', highlight: true },
      { name: 'Flutter', level: 'Proficient', highlight: true },
      { name: 'Dart', level: 'Proficient' },
      { name: 'Verifone POS SDK', level: 'Advanced', highlight: true },
      { name: 'Nexgo POS SDK', level: 'Proficient', highlight: true },
      { name: 'Bluetooth RFCOMM/SPP', level: 'Advanced' },
      { name: 'EMV Chip & NFC', level: 'Advanced' }
    ]
  },
  {
    id: 'database',
    name: 'Databases & Storage',
    iconName: 'Database',
    description: 'Relational data modeling, ACID transactions, and query optimization.',
    skills: [
      { name: 'MySQL', level: 'Advanced', highlight: true },
      { name: 'SQL', level: 'Advanced' },
      { name: 'Oracle Database', level: 'Proficient' },
      { name: 'Room DB (SQLite)', level: 'Advanced', highlight: true },
      { name: 'PostgreSQL', level: 'Proficient' },
      { name: 'Supabase RLS', level: 'Proficient' }
    ]
  },
  {
    id: 'tools',
    name: 'Tools & Workflows',
    iconName: 'Wrench',
    description: 'Development environments, version control, and testing suites.',
    skills: [
      { name: 'Git', level: 'Advanced', highlight: true },
      { name: 'GitHub', level: 'Advanced', highlight: true },
      { name: 'GitLab', level: 'Proficient' },
      { name: 'Postman', level: 'Advanced', highlight: true },
      { name: 'IntelliJ IDEA', level: 'Advanced' },
      { name: 'Android Studio', level: 'Advanced', highlight: true },
      { name: 'VS Code', level: 'Advanced' },
      { name: 'Linux / Bash', level: 'Proficient' }
    ]
  }
];
