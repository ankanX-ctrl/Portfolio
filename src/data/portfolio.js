export const profile = {
  name: 'Ankan Adak',
  role: 'Computer Science & Engineering Student',
  focus: 'Entry-Level Web Developer',
  location: 'Harinakhali, Nimdangi, Hooghly, West Bengal 712414',
  email: 'ankanadak124@gmail.com',
  phone: '+91-9046880322',
  image: '/images/ankan-adak.png',
  links: {
    linkedin: 'https://www.linkedin.com/in/ankan-adak-157160320',
    github: 'https://github.com/ankanX-ctrl',
    facebook: 'https://www.facebook.com/share/19GFeWWMKs/',
    instagram: 'https://www.instagram.com/its_me.aa12?stkn=MTUydGMxcXp6bGwwMA==',
  },
};

export const skillGroups = [
  {
    title: 'Languages',
    skills: ['Java', 'C', 'Python', 'JavaScript (ES6+)'],
  },
  {
    title: 'Frontend',
    skills: ['HTML5', 'CSS3', 'React.js', 'Responsive Web Design'],
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Express.js', 'RESTful APIs'],
  },
  {
    title: 'Databases',
    skills: ['MongoDB', 'MySQL', 'Database Management Systems'],
  },
  {
    title: 'Tools & concepts',
    skills: ['Git', 'GitHub', 'VS Code', 'Generative AI tools', 'OOP', 'DSA'],
  },
];

export const projects = [
  {
    name: 'AI-Powered Resume Builder',
    category: 'Full Stack',
    summary:
      'A web platform for creating and editing ATS-friendly resume layouts, with persistent resume data.',
    problem:
      'The project focuses on helping users generate and edit ATS-friendly resume layouts.',
    features: [
      'Generate and edit resume layouts',
      'User authentication',
      'Resume data CRUD persistence',
    ],
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    visual: 'resume',
  },
  {
    name: 'Weather Forecasting App',
    category: 'Frontend',
    summary:
      'A responsive weather dashboard that presents real-time weather, temperature, and multi-day forecast data.',
    problem:
      'Weather and forecast information is brought together in a responsive dashboard.',
    features: [
      'Real-time weather and temperature',
      'Multi-day forecast data',
      'Responsive dashboard layout',
    ],
    technologies: ['React.js', 'WeatherAPI', 'CSS3'],
    visual: 'weather',
  },
  {
    name: 'Personal Portfolio Website',
    category: 'Frontend',
    summary:
      'An interactive portfolio for presenting personal projects, technical skills, and academic background.',
    problem:
      'Personal projects, skills, and academic background are presented in one accessible portfolio.',
    features: [
      'Interactive project and skills showcase',
      'Accessible UI elements',
      'Cross-browser responsive design',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript'],
    visual: 'portfolio',
  },
  {
    name: 'ProctorX',
    subtitle: 'Online Examination System',
    category: 'Group Project',
    summary:
      'A collaborative project focused on developing an online examination system.',
    problem: 'Detailed problem statement not specified in the resume.',
    features: [],
    technologies: [],
    visual: 'proctor',
  },
];

export const education = [
  {
    qualification: 'B.Tech in Computer Science & Engineering',
    institution: 'Brainware University',
    period: '2023 — 2027',
    result: 'CGPA 9.08 / 10 · up to 6th semester',
  },
  {
    qualification: 'Higher Secondary (12th Class)',
    institution: 'West Bengal Council of Higher Secondary Education',
    period: '2023',
    result: '83.6%',
  },
  {
    qualification: 'Secondary (10th Class)',
    institution: 'West Bengal Board of Secondary Education',
    period: '2021',
    result: '87.42%',
  },
];
