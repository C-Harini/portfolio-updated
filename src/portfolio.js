export const asset = (file) => import.meta.env.BASE_URL + 'media/' + file

export const personal = {
  name: 'Harini C',
  role: 'Computer Science & Engineering Student',
  school: 'National Engineering College',
  degree: 'B.E. Computer Science and Engineering',
  period: '',
  cgpa: '9.44',
  email: 'harinijoshna9@gmail.com',
  resume: '',
  bio: 'I’m a computer science engineering student at National Engineering College. I build full-stack applications and explore how AI, machine learning, and natural language processing can solve everyday problems.',
}

export const socials = [
  ['GitHub', 'https://github.com/C-Harini'],
  ['LinkedIn', 'https://www.linkedin.com/in/harinic180906/'],
  ['LeetCode', 'https://leetcode.com/u/josh_naa/'],
  ['SkillRack', 'https://www.skillrack.com/profile/485832/99fa06f6a5bd299006db990e7a08c659eb0e8740'],
  ['Instagram', 'https://www.instagram.com/josh_naa18/'],
]

export const skills = [
  ['AI & Machine Learning', ['AI', 'Machine Learning', 'Deep Learning', 'NLP']],
  ['Programming', ['C', 'C++', 'Python', 'Java', 'JavaScript', 'TypeScript']],
  ['Frontend', ['HTML', 'CSS', 'React']],
  ['Backend', ['Node.js', 'Express', 'Spring Boot']],
  ['Databases', ['MongoDB', 'MySQL']],
  ['Frameworks & Libraries', ['Pygame', 'Vite']],
  ['Developer Tools', ['Git', 'GitHub', 'VS Code', 'Jenkins', 'Postman', 'Figma']],
]

const badge = { photograph: 'harini-badge.png', certificateUrl: null }

export const internships = [
  {
    ...badge, id: 'ropar', company: 'IIT Ropar', logo: 'iit-ropar.png', label: 'IIT Ropar',
    color: '#263f60', tint: '#e2eaf4', domain: 'Full stack',
    memories: [
      ['dashboard', 'ViBe course'],
      ['cohort', 'Standup meeting'],
      ['code', 'Breakout rooms'],
      ['cropcare', 'CropCare Advisor project'],
      ['certificate', 'Internship certificate'],
    ],
    role: 'MERN Stack Intern', date: 'Jan – Mar 2026',
    responsibilities: 'Worked on real-world case studies using the MERN stack.',
    learningOutcomes: 'Gained hands-on experience building full-stack applications.',
    technologies: ['MongoDB', 'Express', 'React', 'Node.js'],
  },
  {
    ...badge, id: 'hinelix', company: 'Hinelix Technologies', logo: 'hinelix.png', label: 'Hinelix',
    color: '#315f8c', tint: '#dce8f1', domain: 'Artificial intelligence',
    memories: [
      ['attendance', 'Attendance Management'],
      ['resume', 'Resume Builder'],
      ['hospital', 'Hospital Management System'],
    ],
    role: 'Artificial Intelligence Intern', date: 'Dec 2025 – Jan 2026',
    responsibilities: 'Built attendance and hospital management systems and a résumé builder.',
    learningOutcomes: 'Practiced turning prompts into working apps with AI-assisted coding.',
    technologies: ['AI-assisted coding'],
  },
  {
    ...badge, id: 'prodigy', company: 'Prodigy Infotech', logo: 'prodigy.svg', label: 'Prodigy',
    color: '#82435a', tint: '#f4dfd5', domain: 'Web development',
    format: 'Online · 1 month',
    memories: [
      ['landing', 'Responsive Landing Page'],
      ['stopwatch', 'Stopwatch Web App'],
      ['game', 'Tic-Tac-Toe Web Game'],
      ['weather', 'Weather App'],
      ['portfolio', 'Personal Portfolio Website'],
    ],
    role: 'Web Development Intern', date: 'Aug 2025',
    responsibilities: 'Built five interactive websites with HTML, CSS and JavaScript.',
    learningOutcomes: 'Practiced designing responsive layouts for different screen sizes.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
  },
]

export const activities = [
  { name: 'NASA Space Apps Challenge', issuer: 'NASA Space Apps Challenge', date: 'Dec 2025', result: 'Global Nominee', type: 'Award' },
  { name: 'Blend Coding', issuer: 'Vel Tech High Tech College of Engineering', date: 'Sep 2025', result: 'First Prize', type: 'Award' },
  { name: 'IIT Bombay Mapathon', issuer: 'IIT Bombay', date: 'Aug 2025', result: 'Notable Participant', type: 'Participation' },
  { name: 'Code Rewind', issuer: 'M.K. Kumarasamy College of Engineering', date: 'Apr 2025', result: 'First Prize', type: 'Award' },
  { name: 'Thoothukudi Cyber Hackathon', date: 'Mar 2025', result: 'Finalist · Top 19 among 470 teams', type: 'Participation' },
]

