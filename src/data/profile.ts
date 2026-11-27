import { ProfileData } from '../types/portfolio';

export const profileData: ProfileData = {
  name: 'Nethmi Umesha',
  role: 'Full Stack Developer & Software Engineer',
  tagline: 'I build digital experiences, intelligent applications and reliable software solutions.',
  avatarUrl: '/assets/profile.jpg',
  location: 'Colombo / Matara, Sri Lanka',
  email: 'n.u.m.hewage@gmail.com',
  phone: '+94 74 027 8183',
  github: 'https://github.com/hewageumesha',
  linkedin: 'https://linkedin.com/in/nethmiumesha',
  bio: [
    'I am an Information and Communication Technology undergraduate at the University of Ruhuna and a passionate Full Stack Software Developer with hands-on enterprise engineering experience at Epic Lanka (Pvt) Ltd.',
    'My core expertise lies in designing and building mission-critical POS payment integrations, ISO 8583 financial switching pipelines, reactive web applications with React and TypeScript, and robust backend microservices with Java, Spring Boot, and Go.',
    'Beyond software engineering, I am actively engaged in academic deep learning research, focusing on automated vulnerability detection in smart contracts across multilingual blockchain ecosystems.'
  ],
  education: {
    degree: 'Bachelor of Information and Communication Technology Honours',
    department: 'Department of ICT',
    faculty: 'Faculty of Technology',
    institution: 'University of Ruhuna, Sri Lanka',
    period: '2022 – Present',
    status: 'Final Year Undergraduate'
  },
  currentRole: {
    title: 'Full Stack Developer Intern',
    company: 'Epic Lanka (Pvt) Ltd.',
    period: 'May 2026 – Present',
    team: 'Point of Sale (POS) & Payment Technologies Team'
  },
  professionalInterests: [
    'Full Stack Development',
    'Backend Engineering',
    'Android Application Development',
    'Payment Technologies (SmartPOS / ISO 8583)',
    'Software Architecture & Security',
    'Artificial Intelligence & Deep Learning',
    'Blockchain & Smart Contract Security'
  ],
  stats: [
    { label: 'Enterprise Experience', value: '06+', detail: 'Months at Epic Lanka' },
    { label: 'Completed Systems', value: '10+', detail: 'Enterprise & Open Source' },
    { label: 'Technical Credentials', value: '09+', detail: 'Cloud, Networking & API Certs' },
    { label: 'Final Year Research', value: '01', detail: 'Smart Contract Security AI' }
  ]
};
