import { EducationItem, CertificationItem, AchievementItem } from '../types/portfolio';

export const educationData: EducationItem[] = [
  {
    degree: 'Bachelor of Information and Communication Technology Honours – BICT (Hons)',
    field: 'Information and Communication Technology (Software Technology Specialization)',
    institution: 'University of Ruhuna, Sri Lanka',
    department: 'Department of Information and Communication Technology',
    faculty: 'Faculty of Technology',
    location: 'Matara, Sri Lanka',
    period: '2022 – Present',
    currentStatus: 'Final Year Undergraduate',
    keyCoursework: [
      'Advanced Software Engineering & Design Patterns',
      'Data Structures & Algorithms',
      'Database Management Systems & Distributed Databases',
      'Object-Oriented Programming (Java, C++)',
      'Web Application Architecture & Development',
      'Mobile Application Engineering',
      'Information Security & Applied Cryptography',
      'Operating Systems & Computer Networks',
      'Artificial Intelligence & Machine Learning'
    ],
    academicFocus: [
      'Specialized in enterprise software architecture, full-stack systems, and distributed computing.',
      'Active participant in departmental innovation initiatives, hackathons, and technical symposiums.',
      'Final-year undergraduate dissertation investigating deep learning applications for blockchain security.'
    ]
  }
];

export const certificationsData: CertificationItem[] = [
  {
    id: 'cert-aviatrix-ace',
    title: 'Aviatrix Certified Engineer (ACE) – Multicloud Network Associate',
    issuer: 'Aviatrix Systems',
    date: '2024',
    icon: 'Cloud',
    tags: ['Multicloud', 'Cloud Networking', 'AWS', 'Azure', 'GCP'],
    highlight: true
  },
  {
    id: 'cert-postman-expert',
    title: 'Postman API Fundamentals Student Expert',
    issuer: 'Postman',
    date: '2024',
    icon: 'Send',
    tags: ['REST APIs', 'Postman', 'API Testing', 'Automation'],
    highlight: true
  },
  {
    id: 'cert-uom-trainee',
    title: 'Trainee Full Stack Developer',
    issuer: 'University of Moratuwa (Center for Open & Distance Learning)',
    date: '2023',
    icon: 'Code',
    tags: ['Full Stack', 'Web Development', 'React', 'Node.js']
  },
  {
    id: 'cert-hackerrank-se',
    title: 'Software Engineer Skill Certification',
    issuer: 'HackerRank',
    date: '2024',
    icon: 'Terminal',
    tags: ['Problem Solving', 'Data Structures', 'Algorithms']
  },
  {
    id: 'cert-ctiga-member',
    title: 'Certified Member – CTIGA (Commercial Technologies & Innovation)',
    issuer: 'CTIGA Global',
    date: '2024',
    icon: 'Award',
    tags: ['Technology Leadership', 'Industry Standard']
  },
  {
    id: 'cert-cybersecurity-foundation',
    title: 'Cybersecurity Fundamentals & Network Security',
    issuer: 'Cisco Networking Academy',
    date: '2023',
    icon: 'Shield',
    tags: ['Network Security', 'Cryptography', 'Threat Defense']
  }
];

export const achievementsData: AchievementItem[] = [
  {
    title: 'Project Management & Technical Lead',
    category: 'Leadership & Teamwork',
    organization: 'AIESEC in Sri Lanka',
    period: '2023 – 2024',
    description:
      'Led the technical development team for membership administration systems. Managed sprint backlogs, authored Software Requirements Specifications (SRS), and coordinated multi-developer releases.'
  },
  {
    title: 'FinTech SmartPOS Integration Certification',
    category: 'Industry Achievement',
    organization: 'Epic Lanka (Pvt) Ltd. / Bank of Maldives',
    period: '2026',
    description:
      'Certified the 7-transaction ECR lifecycle across 4 Verifone terminal models with 100% host reconciliation across USD and MVR dual-currency clearing.'
  },
  {
    title: 'Department Innovation & Academic Symposia',
    category: 'Academic Activity',
    organization: 'Faculty of Technology, University of Ruhuna',
    period: '2022 – Present',
    description:
      'Represented the Department of ICT in university technology showcases, presenting interactive software engineering prototypes and cryptography tools.'
  }
];
