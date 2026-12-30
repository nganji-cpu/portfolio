// All site content lives here. Edit this file to update the portfolio.
// TODO: Add project links (live/demo/GitHub repos) when available.
// TODO: Add project screenshots (place images in /public and reference them here).
// TODO: Add "what I learned" notes for each project in your own words.
// TODO: Replace the photo path if you prefer a different file name (currently using the existing file).
// TODO: Add your deployed site URL once the site is live.

export const site = {
  name: 'Nganji Mpabuka Armand Paul',
  shortName: 'Nganji',
  title: 'Software Developer',
  location: 'Kigali, Rwanda',
  email: 'nganjiarmand1@gmail.com',
  linkedin: 'https://linkedin.com/in/nganji-armand-0790713ab',
  github: 'https://github.com/nganji-cpu',
  // Existing file in /public (exact name as requested)
  photo: '/snapgram.io_nen2nvc67r2r.jpg',
  photoAlt: 'Portrait of Nganji Mpabuka Armand Paul',
  // Existing file in /public (exact name as requested)
  cv: '/CV.pdf',
  seo: {
    description:
      'Software developer in Kigali, Rwanda. I build clear, useful websites and web applications with care.',
    // TODO: Set this to your deployed URL, e.g. "https://your-domain.vercel.app"
    url: '',
  },
}

export const home = {
  eyebrow: 'Software Developer · Kigali, Rwanda',
  heading: "I’m Nganji. I build software that’s clear and useful.",
  intro:
    'I’m a software development graduate with a foundation in full-stack web development. I enjoy turning real needs into practical websites and web applications.',
  primaryCta: { label: 'View my work', href: '/projects' },
  secondaryCta: { label: 'Download CV', href: site.cv, download: true },
}

export const about = {
  heading: 'About',
  intro:
    'I’m Nganji Mpabuka Armand Paul, a software developer based in Kigali, Rwanda.',
  story: [
    'I’m a software development graduate with a foundation in full-stack web development. I like building things that are useful, easy to understand, and made with care.',
    'Right now, I’m an apprentice at Solvit Africa, where I’m growing through practical learning and professional development. I value steady progress, clear communication, and work that solves a real problem.',
    // TODO: Add a short personal detail here if you’d like (a hobby, what drew you to software, etc.).
  ],
  workHeading: 'How I work',
  workIntro: 'I keep my process simple and steady.',
  workPrinciples: [
    {
      title: 'Understand',
      description: 'I start by learning what the problem is and who it is for.',
    },
    {
      title: 'Plan',
      description: 'I break the work into clear steps before I write code.',
    },
    {
      title: 'Build',
      description: 'I build carefully, keeping the structure clean and easy to follow.',
    },
    {
      title: 'Test',
      description: 'I check that things work well and fix what does not.',
    },
    {
      title: 'Improve',
      description: 'I refine the details and look for ways to make the result better.',
    },
  ],
}

export const services = {
  heading: 'What I can help with',
  intro:
    'Here are the kinds of work I can support you with, based on the skills I’ve been building.',
  items: [
    {
      title: 'Websites',
      description:
        'Clear, responsive websites that present information well and work across devices.',
    },
    {
      title: 'Web applications',
      description:
        'Practical web apps that help people complete tasks and manage information.',
    },
    {
      title: 'REST APIs and databases',
      description:
        'Backend services and data storage that keep an application organised and reliable.',
    },
    {
      title: 'Frontend from a design',
      description:
        'Turning a design into a working interface with attention to layout, spacing, and detail.',
    },
  ],
}

export const skills = {
  heading: 'Skills',
  groups: [
    {
      label: 'Languages and markup',
      items: ['HTML5', 'CSS', 'JavaScript', 'PHP', 'Python', 'Solidity', 'Dart'],
    },
    {
      label: 'Frontend',
      items: ['React', 'Tailwind CSS'],
    },
    {
      label: 'Backend and data',
      items: ['Node.js', 'Express', 'REST APIs', 'MySQL', 'MongoDB'],
    },
    {
      label: 'Tools',
      items: ['GitHub', 'VS Code', 'Virtual Machines', 'Adobe Photoshop', 'CapCut'],
    },
    {
      label: 'Also studied',
      items: ['System administration', 'Networking', 'DevOps', 'Applied mathematics'],
    },
  ],
  strengths: {
    label: 'Strengths',
    items: [
      'Problem solving',
      'Public speaking',
      'Teamwork',
      'Communication',
      'Adaptability',
      'Time management',
    ],
  },
}

export const projects = [
  {
    slug: 'kigali-heights-residence',
    name: 'Kigali Heights Residence',
    status: 'Demo',
    summary:
      'A demo website for a fictional residence, with accommodation information and digital booking.',
    featured: true,
    // Factual restatement of the provided description.
    problem:
      'A fictional residence needed a clear website to present accommodation information and handle digital booking.',
    role: 'Developer',
    // TODO: Add more detail about your specific role on this project.
    stack: ['HTML', 'CSS', 'JavaScript'],
    // TODO: Replace/confirm the stack if it used different tools.
    learned: '',
    // TODO: Add what you learned from this project.
    links: [
      // TODO: Add live demo or repository link.
      // { label: 'Live demo', href: 'https://...' },
      // { label: 'Source code', href: 'https://github.com/...' },
    ],
    screenshots: [
      // TODO: Add screenshots, e.g. { src: '/projects/kigali-heights.jpg', alt: 'Kigali Heights homepage' }
    ],
  },
  {
    slug: 'sales-record-management-system',
    name: 'Sales Record Management System',
    status: 'Practical exam',
    summary:
      'A system for managing sales records, built and presented for a practical exam.',
    featured: true,
    problem:
      'A practical exam project that required a working system for recording and managing sales data.',
    role: 'Developer — built and presented the system for a practical exam.',
    stack: ['React', 'Node.js', 'Express', 'MySQL'],
    learned: '',
    // TODO: Add what you learned from this project.
    links: [
      // TODO: Add repository or demo link.
    ],
    screenshots: [],
  },
  {
    slug: 'zackgrafix',
    name: 'Zackgrafix',
    status: 'In progress',
    summary:
      'A talent platform in progress. I work on the backend with a frontend partner.',
    featured: true,
    problem:
      'A talent platform being built to connect people and opportunities, developed in collaboration with a frontend partner.',
    role: 'Backend developer — working with Node.js, Express, and MySQL.',
    stack: ['Node.js', 'Express', 'MySQL'],
    learned: '',
    // TODO: Add what you learned from this project.
    links: [],
    screenshots: [],
  },
  {
    slug: 'vacai',
    name: 'VacAI',
    status: 'In progress',
    summary: 'An AI travel planning app in progress. I am building the frontend.',
    featured: false,
    problem:
      'An AI travel planning app in progress, designed to help people plan trips.',
    role: 'Frontend developer — building the frontend.',
    stack: ['React'],
    // TODO: Add other frontend tools used (e.g. Tailwind CSS) if applicable.
    learned: '',
    // TODO: Add what you learned from this project.
    links: [],
    screenshots: [],
  },
]

export const experience = [
  {
    role: 'Apprentice',
    organisation: 'Solvit Africa (with ILO and RTB)',
    period: 'Current',
    description: 'Practical learning and professional development.',
  },
  {
    role: 'Bridge Programme Participant',
    organisation: 'UNIPOD Innovation Centre',
    period: 'March to May 2026',
    description:
      'Practical software development and innovation in a collaborative team.',
  },
  {
    role: 'Trainee',
    organisation: 'CCI Rwanda',
    period: 'Previous',
    description: 'Professional training.',
  },
]

export const education = [
  {
    qualification: 'Level 5 Diploma in Software Development',
    institution: 'Muhabura Integrated Polytechnic College',
    period: '2023 to 2026',
    description: '',
  },
]

export const languages = [
  { name: 'Kinyarwanda', level: 'Native' },
  { name: 'English', level: 'Fluent' },
  { name: 'French', level: 'Basic' },
]

export const englishTest = {
  name: 'IELTS Academic',
  score: '7.5 overall',
  breakdown: [
    { label: 'Listening', score: '8.5' },
    { label: 'Reading', score: '7.0' },
    { label: 'Speaking', score: '7.5' },
    { label: 'Writing', score: '6.0' },
  ],
}

export const community = [
  {
    name: 'GDG Kigali',
    role: 'Member',
    description: '',
  },
]
