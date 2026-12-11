import servicePreview from '../assets/Screenshot 2026-08-10 081420.png';
import ecommercePreview from '../assets/ecommerce-platform.jpg';
import realEstatePreview from '../assets/real-estate-task.webp';
import resumeFile from '../assets/ABUBAKKAR A.pdf';

export const navigation = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export const skills = [
  { category: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'React', 'React Native','Next JS'] },
  { category: 'Backend', items: ['Node.js', 'Express', 'REST APIs', 'Authentication','Socket.IO','web sockets'] },
  { category: 'Databases', items: ['MongoDB'] },
  { category: 'AI tools and integration', items: ['Antigravity', 'Codex', 'Ollama','Rag'] },
  { category: 'Developer tools', items: ['Git', 'GitHub'] },
  { category: 'Cloud and deployment', items: ['AWS', 'CI/CD'] },
];

export const projectCategories = [
  { id: 'full-stack-ai', label: 'Full-stack and AI projects' },
  { id: 'design', label: 'Design projects' },
  { id: 'other', label: 'Other projects' },
];

export const projects = [
  {
    title: 'E-commerce Platform',
    category: 'full-stack-ai',
    description: 'An online storefront for browsing products and shopping in one place.',
    image: ecommercePreview,
    imageAlt: 'Green paper shopping bag on a pale mint background',
    preview: 'shop',
    technologies: ['React', 'Redux Toolkit', 'Tailwind CSS', 'GSAP', 'Express', 'Mongoose'],
    links: [
      { label: 'Live link', url: 'https://ecommerce-platform-gold-six.vercel.app/' },
      { label: 'GitHub', url: 'https://github.com/abubakkar-dev-code/ecommerce-platform' },
    ],
  },
  {
    title: 'AI-powered Job Portal',
    category: 'full-stack-ai',
    description: 'I’m working on a job portal that uses AI to help people discover relevant opportunities.',
    preview: 'jobs',
    technologies: ['AI'],
    inProgress: true,
  },
  {
    title: 'Real Estate Task',
    category: 'design',
    description: 'A real estate website design with GSAP animations.',
    image: realEstatePreview,
    imageAlt: 'Hero artwork from the Real Estate Task website',
    technologies: ['React', 'Tailwind CSS', 'GSAP'],
    links: [
      { label: 'Live link', url: 'https://real-estate-task-sigma.vercel.app/' },
      { label: 'GitHub', url: 'https://github.com/abubakkar-dev-code/Real-Estate-Task' },
    ],
  },
  {
    title: 'Enterprise Service Management Platform',
    category: 'design',
    description: 'A service management interface for handling enterprise requests and workflows.',
    image: servicePreview,
    technologies: ['React', 'Redux', 'Tailwind CSS'],
    links: [
      { label: 'Live link', url: 'https://react-landing-page-tailwind-css-theta.vercel.app/' },
      { label: 'GitHub', url: 'https://github.com/abubakkar-dev-code/react-landing-page-tailwind-css' },
    ],
  },
];

export const experience = [
  {
    dates: '2025–2026',
    title: 'AOI Programmer',
    organization: 'Foxconn Technologies',
  },
  {
    dates: '2024–2025',
    title: 'MERN Stack Developer',
    organization: 'Yoho Technologies Pvt. Ltd.',
    details: 'Built reusable React interfaces, integrated APIs into React Native apps, and worked on debugging and performance across the MERN stack.',
  },
];

export const certifications = [
  {
    dates: '2026–present',
    title: 'Full-stack and generative AI studies',
    details: 'Learning to build full-stack web applications and integrate generative AI into features and user workflows.',
  },
];

export const defaultProfile = {
  name: 'Abubakkar A',
  role: 'a full-stack developer',
  location: 'Chennai, India',
  about: [
    'I build applications from the interface through to the API and database. My work includes responsive React interfaces, mobile apps with React Native, and backend services with Node.js and MongoDB.',
    'I’m currently developing my skills in system design, AWS, and AI engineering.',
  ],
  email: 'abubakkarm620@gmail.com',
  phone: '+91 8072062979',
  socialLinks: [
    'https://github.com/abubakkar-dev-code',
    'https://www.linkedin.com/in/abubakkar-a-a-692504267/',
  ],
};

export const defaultResume = { url: resumeFile, external: false };
