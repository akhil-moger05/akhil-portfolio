export const profile = {
  photo: './akhil-640.jpg',
  github: 'https://github.com/akhil-moger05',
  linkedin: 'https://www.linkedin.com/in/akhil-moger-453050389/',
  email: 'akhilmoger0987@gmail.com',
}

export const skillGroups = [
  { title: 'Frontend', skills: ['React', 'TypeScript', 'Tailwind CSS', 'React Router', 'JavaScript', 'HTML', 'CSS', 'Monaco Editor'] },
  { title: 'Backend', skills: ['Node.js', 'Express', 'PocketBase', 'Firebase Authentication'] },
  { title: 'Database', skills: ['SQLite', 'PocketBase', 'MySQL', 'Firebase Firestore'] },
  { title: 'Tools', skills: ['Git/GitHub', 'Vite', 'VS Code', 'Render'] },
]

export const projects = [
  {
    title: 'FreshResume',
    description: 'Free resume maker that helps Indian freshers build a professional resume and download it as a PDF.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'Node.js', 'Express', 'SQLite', 'PDFKit'],
    screenshot: './freshresume.png',
    live: 'https://freshresume-3d6s.onrender.com',
    github: 'https://github.com/akhil-moger05/FreshResume',
  },
  {
    title: 'Estate Sync',
    description: 'Property paperwork app where users file a request and track every step live from their phone.',
    tech: ['React', 'Vite', 'Tailwind CSS', 'React Router', 'PocketBase'],
    screenshot: './estatesync.png',
    github: 'https://github.com/akhil-moger05/estate-sync',
  },
  {
    title: 'DevCollab',
    description: 'Realtime code snippet sharing tool built with React, Firebase and Monaco Editor.',
    tech: [
      'React 19', 'TypeScript', 'Vite', 'Tailwind CSS 4', 'Lucide Icons',
      'Monaco Editor (@monaco-editor/react)', 'Firebase Cloud Firestore', 'Firebase Google Sign-In',
    ],
    screenshot: './DevCollab.png',
    live: 'https://gen-lang-client-0427150765.web.app/',
    github: 'https://github.com/akhil-moger05/DevCollab',
  },
  {
    title: 'Campus Placement Portal & Drive Tracker',
    description: 'Placement portal I am building, where students apply to drives and admins track status.',
    status: 'In progress',
    tech: ['React 19', 'TypeScript', 'Vite', 'MySQL'],
    screenshot: './placetrack.png',
    live: 'https://campus-placement-portal-teal-seven.vercel.app/',
    github: 'https://github.com/akhil-moger05/campus-placement-portal',
  },
]
