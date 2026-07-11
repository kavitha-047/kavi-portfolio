export interface PersonalInfo {
  name: string;
  title: string;
  subtitle: string;
  bio: string;
  aboutText: string;
  focusQuote: string;
  email: string;
  github: string;
  linkedin: string;
  resume: string;
  location: string;
  photo: string;
}

export interface SkillItem {
  name: string;
  level: number; // percentage
}

export interface SkillCategory {
  title: string;
  skills: SkillItem[];
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  tags: string[];
  live: string;
  github: string;
  image: string;
  features: string[];
  challenges: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  image: string;
}

export interface JourneyItem {
  id: string;
  type: "Internship" | "Course" | "Education";
  year: string;
  title: string;
  company: string;
  description: string;
  credentialLink: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: "Layout" | "Sparkles" | "Globe" | "Brain";
}

export const personalInfo: PersonalInfo = {
  name: "Kavitha Kanagaraj",
  title: "Frontend Developer",
  subtitle: "Web Developer",
  bio: "I build modern, scalable and high-performance web applications using React, Tailwind and cutting-edge frontend technologies. Passionate about creating beautiful and functional user experiences.",
  aboutText: "As a 2025 Computer Science graduate with a focus on Front-End development, I am driven to craft responsive, high-performance web applications that combine elegant design with seamless user experiences.",
  focusQuote: "Leveraging AI as a productivity partner to enhance creativity, efficiency, and problem solving.",
  email: "kavithakamala047@gmail.com",
  github: "https://github.com/kavitha-047",
  linkedin: "https://www.linkedin.com/in/kavitha470/",
  resume: "/assets/Kavitha Resume1-C-eJ4_0K.pdf",
  location: "India",
  photo: "/kaviphoto.jpeg"
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Frontend Development",
    skills: [
      { name: "React / Next.js", level: 85 },
      { name: "JavaScript (ES6+)", level: 88 },
      { name: "Tailwind CSS", level: 92 },
      { name: "HTML5 & CSS3", level: 95 },
      { name: "TypeScript", level: 75 }
    ]
  },
  {
    title: "Backend & Databases",
    skills: [
      { name: "Supabase", level: 80 },
      { name: "Firebase", level: 78 },
      { name: "RESTful APIs", level: 82 }
    ]
  },
  {
    title: "Tools & Technologies",
    skills: [
      { name: "Git & GitHub", level: 88 },
      { name: "Vite", level: 85 },
      { name: "WordPress", level: 82 },
      { name: "Framer Motion", level: 80 }
    ]
  },
  {
    title: "AI Tools & Workflows",
    skills: [
      { name: "Vibe Coding", level: 90 },
      { name: "Cursor IDE / LLMs", level: 88 },
      { name: "Prompt Engineering", level: 85 }
    ]
  }
];

export const techStackLogos = [
  { name: "HTML", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { name: "CSS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "React", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "Tailwind", icon: "https://www.vectorlogo.zone/logos/tailwindcss/tailwindcss-icon.svg" },
  { name: "Vite", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vitejs/vitejs-original.svg" },
  { name: "WordPress", icon: "https://www.vectorlogo.zone/logos/wordpress/wordpress-icon.svg" },
  { name: "Supabase", icon: "https://www.vectorlogo.zone/logos/supabase/supabase-icon.svg" }
];

export const projectsData: ProjectItem[] = [
  {
    id: "project-1",
    title: "I love PDF",
    description: "A web-based PDF utility application that allows users to merge and split documents seamlessly in the browser. Built with a focus on performance and simplicity.",
    longDescription: "I love PDF is a robust browser-based utility that lets users manage PDF documents with ease. The application performs resource-heavy file operations (such as splitting and merging pages) completely in the client side, minimizing server load and ensuring absolute privacy. It integrates with Firebase for optional user dashboards, history tracking, and cloud storage backups, enabling a seamless PDF editing flow.",
    tags: ["React", "Tailwind", "Firebase"],
    live: "https://intern-proto2.vercel.app/",
    github: "https://github.com/MuthuKr1shhnan/intern-proto2",
    image: "/ilovepdf.png",
    features: [
      "Merge multiple PDF files into one in seconds",
      "Split large PDFs into single page documents or custom ranges",
      "100% Client-side processing for high security and privacy",
      "Modern dark-themed responsive user interface",
      "Firebase integration for optional backups and document history"
    ],
    challenges: "Managing memory buffers and file sizes during client-side merge/split operations to prevent browser crashes was a key challenge. Solved by processing files using streaming APIs and optimized library configurations."
  },
  {
    id: "project-2",
    title: "Plantee",
    description: "A responsive plant care web app that helps users explore plant species, care tips, and build a personal plant wishlist. Designed with a fresh UI.",
    longDescription: "Plantee is a beautiful and immersive plant companion application designed to help enthusiasts discover botany details, keep track of care routines, and curate their own collection. Built using Supabase as a realtime backend, it features dynamic search, category filters, and watering reminders. Users can authenticate, add custom plants to their wishlist, and read daily care tips.",
    tags: ["Supabase", "JavaScript", "Framer Motion"],
    live: "https://planteee.netlify.app/",
    github: "https://github.com/kavitha-047/plantee",
    image: "/plantee.png",
    features: [
      "Interactive plant database search & category filter",
      "Realtime wishlist tracking powered by Supabase Auth",
      "Watering schedules and basic fertilization tips",
      "Bespoke page transitions and micro-interactions",
      "Fully responsive design for indoor gardening on the go"
    ],
    challenges: "Syncing wishlist updates in real-time across multiple devices and handling Supabase session states elegantly. Resolved by utilizing Supabase subscription hooks and Framer Motion's AnimatePresence."
  },
  {
    id: "project-3",
    title: "Client-Portfolio",
    description: "A modern and responsive portfolio website created for my client, to showcase profile, skills, and personal brand with clean and aesthetic design.",
    longDescription: "A tailor-made client portfolio website engineered to amplify their digital footprint. Created with React and Framer Motion, it showcases the client's work, experience, and certifications. Designed with an ultra-clean, minimalistic aesthetic to highlight visual work and credentials while keeping user navigation intuitive and simple.",
    tags: ["Netlify", "React", "Framer Motion"],
    live: "https://manjulasivasamy.netlify.app/",
    github: "https://github.com/kavitha-047/manju--portfolio",
    image: "/manju-p-card.jpg",
    features: [
      "Frosted-glass UI sections and layouts",
      "Interactive contact form with automated email notification",
      "Smooth parallax sections and card hover lifts",
      "Optimized image loading and lightning fast Netlify deployment",
      "Dynamic portfolio filtering system"
    ],
    challenges: "Achieving complex timeline animations that load smoothly on weak mobile networks. Solved by fine-tuning Framer Motion transition curves and optimizing assets."
  },
  {
    id: "project-4",
    title: "Sri Arungaraiamman School Website",
    description: "Designed and developed a responsive school website to present school information, improve online presence, and make it easier for students and parents to access important details.",
    longDescription: "Sri Arungaraiamman School Website is a custom web solution designed to modernize the school's communication portal. Developed using pure HTML5, CSS3, and JavaScript, it offers an informative landing page, admission guides, faculty profiles, and dynamic event announcements. This project replaced paper pamphlets with an accessible digital portal for parents, prospective students, and alumni.",
    tags: ["JavaScript", "CSS", "HTML"],
    live: "https://srianungaraiammamschool.netlify.app/",
    github: "https://github.com/kavitha-047/School-Website",
    image: "/school.png",
    features: [
      "Structured school info directories (Admissions, Curriculum, Faculty)",
      "Dynamic photo gallery of campus events and facilities",
      "Interactive contact form and school location map",
      "Semantic HTML5 structure for optimized SEO rankings",
      "Mobile-first navigation drawer"
    ],
    challenges: "Creating complex grids and photo layouts that maintain structural ratio and alignments across high-resolution desktops and small phone displays without utility frameworks. Solved using CSS Flexbox and Grid media-query strategies."
  }
];

export const certificationsData: CertificationItem[] = [
  {
    id: "cert-1",
    title: "Front-End Development",
    issuer: "Mentor Hints",
    year: "2025",
    image: "/course.png"
  },
  {
    id: "cert-2",
    title: "Front-End Development Internship",
    issuer: "Mentor Hints",
    year: "2025",
    image: "/internship.png"
  },
  {
    id: "cert-3",
    title: "WordPress Development",
    issuer: "Udemy",
    year: "2025",
    image: "/Wordpress.jpg"
  },
  {
    id: "cert-4",
    title: "Vibe Coding & AI Workflows",
    issuer: "Udemy",
    year: "2025",
    image: "/vibw coding.jpg"
  },
  {
    id: "cert-5",
    title: "AI Course by Google",
    issuer: "Coursera",
    year: "2026",
    image: "/google-ai.png"
  },
  {
    id: "cert-6",
    title: "Google Prompt Engineering",
    issuer: "Coursera",
    year: "2026",
    image: "/google-prompt.png"
  }
];

export const journeyData: JourneyItem[] = [
  {
    id: "journey-1",
    type: "Internship",
    year: "2025",
    title: "Frontend Intern",
    company: "MentorHints",
    description: "Developed a Full Stack Application, collaborated with UI/UX Team, Frontend Team, and Backend Team. Created responsive client-facing interfaces, integrated external APIs, and maintained clean version control records.",
    credentialLink: "/internship.png"
  },
  {
    id: "journey-2",
    type: "Course",
    year: "2025",
    title: "Front-End Development",
    company: "Mentor Hints",
    description: "Comprehensive certification on modern frontend technologies including React, Tailwind CSS, JavaScript ES6+, responsive design principles, and developer tools.",
    credentialLink: "/course.png"
  },
  {
    id: "journey-3",
    type: "Education",
    year: "2021 - 2025",
    title: "Bachelor of Engineering (B.E.) in Computer Science",
    company: "Anna University Affiliate",
    description: "Successfully graduated with a degree in Computer Science and Engineering. Built foundational strengths in data structures, algorithms, databases, web technologies, and software engineering methodologies.",
    credentialLink: "#"
  }
];

export const servicesData: ServiceItem[] = [
  {
    id: "service-1",
    title: "Front-End Engineering",
    description: "Building responsive, highly optimized, and modular client-side architectures using Next.js, React, and TypeScript. Pixel-perfect translation of designs.",
    iconName: "Layout"
  },
  {
    id: "service-2",
    title: "Fluid Micro-Interactions",
    description: "Adding luxury transitions and motion design with Framer Motion and GSAP to elevate the user experience while maintaining standard performance budgets.",
    iconName: "Sparkles"
  },
  {
    id: "service-3",
    title: "WordPress Development",
    description: "Custom WordPress setups, theme integrations, and page builders tailored for businesses that require quick-editing capabilities and search rankings.",
    iconName: "Globe"
  },
  {
    id: "service-4",
    title: "AI Integrations & Prompts",
    description: "Integrating intelligent LLM agents, chatbot components, or building workflows that utilize prompt engineering to automate business logic.",
    iconName: "Brain"
  }
];
