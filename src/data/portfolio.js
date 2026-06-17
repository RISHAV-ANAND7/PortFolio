export const profile = {
  name: 'Rishav Anand',
  role: 'Software Engineering Student | Backend & Distributed Systems',
  location: 'Vadodara, Gujarat, India',
  education: 'B.Tech CSE, Parul University',
  graduation: '2027',
  email: 'rishavanand773@gmail.com',
  resume: '/resume/Rishav_Anand_Resume.pdf',
  availability: 'Open to SDE internships and 2027 graduate roles',
}

export const links = {
  github: 'https://github.com/RISHAV-ANAND7',
  linkedin: 'https://www.linkedin.com/in/rishavanand1/',
  rateLimiter: 'https://github.com/RISHAV-ANAND7/Distributed-Rate-Limiter-Gateway',
  crdtEditor: 'https://github.com/RISHAV-ANAND7/Distributed-RealTime-Collaborative-Editor',
  positionTracker: 'https://github.com/RISHAV-ANAND7/Real-Time-Positon-Tracker',
}

export const heroMetrics = [
  { value: '800+', label: 'DSA problems' },
  { value: '#1461', label: 'Contest rank' },
  { value: '3', label: 'Gateway nodes' },
  { value: '10', label: 'Concurrent clients tested' },
]

export const skillGroups = [
  {
    id: 'CORE',
    title: 'Languages',
    tags: ['Java', 'JavaScript', 'Python', 'C', 'HTML5', 'CSS3'],
    note: 'Primary problem-solving language: Java',
  },
  {
    id: 'WEB',
    title: 'Frontend & Backend',
    tags: ['React', 'Node.js', 'Express', 'REST APIs', 'Socket.IO', 'WebSockets'],
    note: 'Used across full-stack and real-time applications',
  },
  {
    id: 'DATA',
    title: 'Data Stores',
    tags: ['MongoDB', 'Mongoose', 'Redis', 'Aggregation Pipelines'],
    note: 'Operational data, persistence, and shared distributed state',
  },
  {
    id: 'INFRA',
    title: 'Infrastructure',
    tags: ['Docker', 'Nginx', 'GitHub Actions', 'Vercel', 'Git', 'Postman'],
    note: 'Containerized local environments and CI workflows',
  },
  {
    id: 'OBS',
    title: 'Observability & Reliability',
    tags: ['Prometheus', 'Grafana', 'Circuit Breakers', 'Load Testing', 'Health Checks'],
    note: 'Implemented in the distributed rate-limiter project',
  },
  {
    id: 'CS',
    title: 'Computer Science',
    tags: ['DSA', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks', 'System Design'],
    note: 'Interview preparation and academic foundations',
  },
  {
    id: 'DIST',
    title: 'Distributed Systems',
    tags: ['Rate Limiting', 'CRDTs', 'Atomic Operations', 'Eventual Consistency', 'Load Balancing', 'Fault Tolerance'],
    note: 'Hands-on implementation with explicit trade-off analysis',
    wide: true,
  },
]

export const projects = [
  {
    id: 'PROJECT_01',
    status: 'FLAGSHIP',
    title: 'Distributed Rate Limiter + API Gateway',
    summary:
      'A Redis-backed API gateway that enforces shared per-user limits across three Express nodes. It supports fixed-window, sliding-window, and token-bucket strategies selected through configuration.',
    contribution:
      'Implemented atomic Redis Lua scripts, Nginx least-connection load balancing, a CLOSED/OPEN/HALF_OPEN circuit breaker, health checks, and Prometheus/Grafana observability.',
    result:
      'Validated global limits across three Dockerized nodes and recorded approximately 1,200 requests/second in the documented local test environment.',
    metrics: [
      { value: '3', label: 'gateway nodes' },
      { value: '3', label: 'algorithms' },
      { value: '~1.2K', label: 'local req/s' },
    ],
    technologies: ['Node.js', 'Redis', 'Docker', 'Nginx', 'Prometheus', 'Grafana'],
    repository: links.rateLimiter,
    architecture: `${links.rateLimiter}#architecture`,
    testing: `${links.rateLimiter}#manual-testing`,
    visual: 'rate-limiter',
  },
  {
    id: 'PROJECT_02',
    status: 'CORE SYSTEM',
    title: 'Distributed Real-Time Collaborative Editor',
    summary:
      'A collaborative document editor built around a custom Replicated Growable Array CRDT, allowing concurrent browser clients to merge operations without operational transformation or a central editing lock.',
    contribution:
      'Built WebSocket delta synchronization, named-user presence, offline operation handling, document persistence, append-only operation history, permissions, and replay-based recovery workflows.',
    result:
      'Tested overlapping edits from 10 simultaneous clients and verified that replicas converged to the same document state.',
    metrics: [
      { value: '10', label: 'clients tested' },
      { value: 'RGA', label: 'CRDT model' },
      { value: 'Op log', label: 'history model' },
    ],
    technologies: ['React', 'Node.js', 'WebSockets', 'MongoDB', 'Redis', 'Docker'],
    repository: links.crdtEditor,
    visual: 'crdt',
  },
  {
    id: 'PROJECT_03',
    status: 'REAL-TIME APP',
    title: 'Real-Time Position Tracker',
    summary:
      'A browser-based location-sharing application that streams geolocation updates to connected users and renders movement on an interactive map.',
    contribution:
      'Implemented event-driven Socket.IO communication, multi-user updates, browser Geolocation integration, and an interactive tracking interface.',
    result:
      'Demonstrates low-latency bidirectional updates and practical handling of continuously changing client state.',
    metrics: [
      { value: 'Live', label: 'location updates' },
      { value: 'Multi-user', label: 'tracking' },
      { value: 'Socket.IO', label: 'transport' },
    ],
    technologies: ['Node.js', 'Express', 'Socket.IO', 'Geolocation API'],
    repository: links.positionTracker,
    visual: 'tracker',
  },
]

export const achievements = [
  {
    date: '2026-03-22',
    title: 'LeetCode Weekly Contest 494 — Global Rank #1461',
    detail: 'Competitive programming result achieved under contest time constraints.',
    type: 'CONTEST',
  },
  {
    date: '2026',
    title: '800+ DSA Problems Solved',
    detail: 'Practice completed across LeetCode, CodeChef, and Codeforces.',
    type: 'DSA',
  },
  {
    date: '2024',
    title: 'Second Place — HTM 5.0 Hackathon',
    detail: 'Led a four-member full-stack team that built an AI-powered live-location guide.',
    type: 'HACKATHON',
  },
  {
    date: '2026',
    title: '1700+ LeetCode Rating',
    detail: 'Reached a 1700+ contest rating while continuing structured DSA preparation.',
    type: 'RATING',
  },
]

export const certifications = [
  'Artificial Intelligence Fundamentals — IBM',
  'Software Engineering Certification — HackerRank',
  'AWS Academy Cloud Foundations — AWS Academy',
]
