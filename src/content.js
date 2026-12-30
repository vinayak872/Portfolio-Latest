export const profile = {
  name: 'Vinayak Kumar',
  role: 'Software Engineering & DevOps',
  intro:
    'I’m a final-year computer science student at KL University. I build cloud-native apps and automate deployments on AWS.',
  bio: 'I study Software Modelling & DevOps at KL University, Hyderabad. I build full-stack apps, package them with Docker and automate releases with GitHub Actions.',
  focus:
    'I like following a change from a pull request to production, then using logs and pipeline data to see what broke and what to improve.',
  email: 'vinayakkumar893@gmail.com',
  phone: '7970503737',
  github: 'https://github.com/vinayak872',
  linkedin: 'https://www.linkedin.com/in/vinayak872',
  website: 'https://vinayak.page',
  resume: '/vinayak-kumar-cv.pdf',
  portrait: '/vinayak.jpeg',
}

export const zones = [
  'Home',
  'About',
  'Projects',
  'Certifications',
  'Skills',
  'Education',
  'Contact',
]

export const projects = [
  {
    id: 'chat',
    title: 'Real-Time Chat',
    fullTitle: 'Real-Time Chat Application',
    summary: 'Live messaging with JWT authentication and online status.',
    detail:
      'I used Socket.IO to deliver messages and typing indicators, then traced concurrency bugs that appeared when multiple clients connected. The application runs in Docker on AWS EC2 behind an Nginx reverse proxy.',
    stack: [
      'React',
      'Node.js',
      'Socket.IO',
      'MongoDB',
      'JWT',
      'Docker',
      'AWS EC2',
      'Nginx',
      'GitHub Actions',
    ],
    repo: 'realtime-chat-app',
    color: '#ad8aff',
  },
  {
    id: 'sql',
    title: 'ClarifySQL',
    summary: 'A text-to-SQL assistant that asks follow-up questions.',
    detail:
      'When a question leaves a metric or date range open to interpretation, ClarifySQL checks what the user means before writing SQL. It validates read-only queries and runs them across PostgreSQL, MySQL and SQLite.',
    stack: ['React', 'FastAPI', 'MCP', 'SQLGlot'],
    repo: 'ClarifySQL',
    color: '#66dfff',
  },
  {
    id: 'campus',
    title: 'CampusFind',
    summary: 'A campus lost-and-found platform with private claims.',
    detail:
      'Students report a lost or found item and review suggested matches in one place. A private claim lets the owner share identifying details with the finder before they arrange a return.',
    stack: ['MongoDB', 'Express', 'React', 'Node.js'],
    repo: 'CAMPUSFIND',
    color: '#ff9db3',
  },
]

export const skills = [
  ['Languages', ['Python', 'JavaScript', 'Java', 'SQL']],
  ['Frontend', ['React', 'HTML/CSS', 'Tailwind CSS']],
  ['Backend', ['Node.js', 'Django', 'Express', 'REST APIs']],
  ['Databases', ['PostgreSQL', 'MongoDB']],
  ['Cloud & DevOps', ['AWS (EC2, S3)', 'Azure', 'Docker', 'GitHub Actions', 'Terraform', 'Nginx']],
  ['Tools', ['Git/GitHub', 'Postman', 'WebSockets', 'JWT/RBAC']],
]
