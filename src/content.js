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
    id: 'pipeline',
    title: 'Pipeline Visualizer',
    fullTitle: 'DevOps Pipeline Visualizer',
    summary: 'Live GitHub Actions runs and failure alerts across repositories.',
    detail:
      'I built a dashboard that pulls CI/CD runs from the GitHub Actions API and streams updates over WebSockets. Teams can follow builds across repositories, get failure notifications and compare trends over time.',
    stack: [
      'React',
      'Node.js',
      'PostgreSQL',
      'WebSocket',
      'Chart.js',
      'Docker',
      'GitHub Actions',
      'AWS',
    ],
    repo: 'DevOps-Pipeline-Visualizer',
    color: '#66dfff',
  },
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
    id: 'alpha',
    title: 'AlphaTrack',
    fullTitle: 'AlphaTrack — Stock Dashboard',
    summary: 'A real-time market dashboard covering 100+ stock tickers.',
    detail:
      'I built a Django pipeline that pulls market data for over 100 tickers from yfinance. The dashboard uses charts to show price movements and role-based access to protect portfolio data. I deployed it on AWS EC2 and S3.',
    stack: [
      'Django',
      'Python',
      'yfinance',
      'PostgreSQL',
      'JWT/RBAC',
      'Chart.js',
      'Docker',
      'AWS EC2',
      'S3',
      'GitHub Actions',
    ],
    repo: 'stock-analysis-dashboard',
    color: '#ffad91',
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
  {
    id: 'gitops',
    title: 'CLOUD-05',
    fullTitle: 'CLOUD-05 — GitOps CI/CD',
    summary: 'Progressive delivery with automated rollback for unhealthy releases.',
    detail:
      'For my final-year capstone, a teammate and I are building a GitOps pipeline that rolls out releases gradually. It monitors application health during deployment and can roll back a failing version.',
    stack: ['GitOps', 'CI/CD', 'Kubernetes', 'Docker'],
    repo: 'CAPSTONE-FINAL',
    color: '#a3ebcf',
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
