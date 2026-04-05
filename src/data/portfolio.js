export const profile = {
  name: "Imran Pasha",
  nameShort: "IP",
  tagline: "Full Stack Developer",
  location: "Mysuru, Karnataka, India",
  email: "imranhussian1705@gmail.com",
  linkedin: "https://www.linkedin.com/in/imranpashai",
  portfolio: "https://imranpashai.netlify.app",
  github: "https://github.com/imranpashai",
  brandStatement:
    "Full Stack engineer who ships products people actually use — from pixel-perfect React UIs to scalable Node APIs, with a growing edge in Generative AI.",
  summary:
    "5+ years building scalable web and mobile applications. Infosys Certified React & GenAI Professional with hands-on experience across the full stack — React, Node.js, MongoDB, and React Native. Known for clean code, agile collaboration, and a sharp eye for UI/UX.",
  roles: [
    "Full Stack Developer",
    "React Engineer",
    "React Native Developer",
    "GenAI Enthusiast",
  ],
  available: true,
};

export const skills = [
  {
    category: "Frontend",
    icon: "🖥️",
    items: [
      { name: "React.js", icon: "react" },
      { name: "React Native", icon: "react" },
      { name: "Redux", icon: "redux" },
      { name: "JavaScript", icon: "javascript" },
      { name: "TypeScript", icon: "typescript" },
      { name: "HTML5", icon: "html5" },
      { name: "CSS3", icon: "css3" },
    ],
  },
  {
    category: "Backend",
    icon: "⚙️",
    items: [
      { name: "Node.js", icon: "nodejs" },
      { name: "Express.js", icon: "express" },
      { name: "REST APIs", icon: "api" },
      { name: "RBAC", icon: "security" },
    ],
  },
  {
    category: "Database & Cloud",
    icon: "🗄️",
    items: [
      { name: "MongoDB", icon: "mongodb" },
      { name: "Firebase", icon: "firebase" },
    ],
  },
  {
    category: "Tools & Practices",
    icon: "🛠️",
    items: [
      { name: "Git", icon: "git" },
      { name: "Jira", icon: "jira" },
      { name: "Figma", icon: "figma" },
      { name: "Jest", icon: "jest" },
      { name: "Agile/Scrum", icon: "agile" },
      { name: "Prompt Engineering", icon: "ai" },
      { name: "Generative AI", icon: "ai" },
    ],
  },
];

export const experience = [
  {
    company: "Infosys",
    role: "Technology Analyst",
    period: "Oct 2025 – Present",
    duration: "6 months",
    location: "Mysore, Karnataka, India",
    type: "current",
    bullets: [
      "Leading frontend architecture decisions using React.js and Redux for enterprise-scale applications",
      "Implementing Role-Based Access Control (RBAC) systems to enhance security and user management",
      "Driving agile ceremonies and collaborating across cross-functional teams to accelerate delivery",
    ],
    tags: ["React.js", "Redux", "RBAC", "Agile"],
  },
  {
    company: "Infosys",
    role: "Senior System Engineer",
    period: "Oct 2023 – Oct 2025",
    duration: "2 years",
    location: "Mysore, Karnataka, India",
    type: "past",
    bullets: [
      "Delivered robust frontend solutions using ECMAScript, React.js, and Redux.js for large enterprise clients",
      "Established coding standards and led code reviews, improving team code quality by measurable margins",
      "Integrated advanced problem-solving strategies that enhanced system efficiency across deployments",
    ],
    tags: ["React.js", "Redux", "ECMAScript", "Jest", "Unit Testing"],
  },
  {
    company: "Infosys",
    role: "Systems Engineer",
    period: "Aug 2022 – Oct 2023",
    duration: "1 year 3 months",
    location: "Mysore, Karnataka, India",
    type: "past",
    bullets: [
      "Contributed to a major American Express project, owning frontend development from design to deployment",
      "Ensured cross-browser compatibility and responsive design across all deliverables",
      "Managed version control via Git and tracked milestones using Jira, maintaining SDLC compliance",
    ],
    tags: ["React.js", "Node.js", "ECMAScript", "Git", "Jira"],
  },
  {
    company: "Dollarbird",
    role: "Software Engineer — React / React Native",
    period: "Dec 2020 – Aug 2022",
    duration: "1 year 9 months",
    location: "Mysore, Karnataka, India",
    type: "past",
    bullets: [
      "Built cross-platform mobile applications in React Native, shipped to production for real users",
      "Designed intuitive UI components using Figma-to-code workflows with pixel-perfect fidelity",
      "Integrated REST APIs and MongoDB for efficient data management in e-commerce and booking apps",
    ],
    tags: [
      "React Native",
      "React.js",
      "MongoDB",
      "REST API",
      "Figma",
      "DOM",
    ],
  },
  {
    company: "Freelance",
    role: "UI / Web Developer",
    period: "Oct 2019 – Aug 2020",
    duration: "11 months",
    location: "Remote",
    type: "past",
    bullets: [
      "Delivered client websites with clean HTML, CSS, and JavaScript foundations",
      "Focused on user-friendly and visually appealing interfaces for small businesses",
    ],
    tags: ["HTML", "CSS", "JavaScript"],
  },
];

export const education = [
  {
    institution: "Visvesvaraya Technological University",
    degree: "Bachelor of Engineering — Electronics & Communication",
    period: "May 2015 – Oct 2019",
    location: "Karnataka, India",
  },
];

export const certifications = [

  {
    name: "Prompt Engineering + Responsible AI",
    issuer: "Infosys",
    icon: "💻",
    link: 'https://www.linkedin.com/embed/feed/update/urn:li:share:7442202983905468416'
  },
  {
    name: "Infosys Certified React Professional",
    issuer: "Infosys",
    icon: "⚛️",
  },
  {
    name: "Infosys Certified Generative AI Professional",
    issuer: "Infosys",
    icon: "🤖",
  },
  {
    name: "Prompt Engineering",
    issuer: "LinkedIn Learning",
    icon: "💡",
  },
  {
    name: "Succeeding in Web Development: Full Stack and Front End",
    issuer: "LinkedIn Learning",
    icon: "🌐",
  },
  {
    name: "Programming Foundations: Fundamentals",
    issuer: "LinkedIn Learning",
    icon: "📐",
  },
  {
    name: "Programming Foundations: Databases",
    issuer: "LinkedIn Learning",
    icon: "🗄️",
  },
  {
    name: "HTML Essential Training",
    issuer: "LinkedIn Learning",
    icon: "🏷️",
  },
];

export const projects = [
  {
    name: "Enterprise Frontend Platform",
    client: "American Express (via Infosys)",
    description:
      "Led frontend development for a high-traffic enterprise-grade platform for American Express. Built scalable React.js + Redux components with strict RBAC, cross-browser compatibility, and performance optimization.",
    tech: ["React.js", "Redux", "ECMAScript", "Node.js", "Jira", "Git"],
    featured: true,
    gradient: "linear-gradient(135deg, #00f5ff22, #7b2fff22)",
  },
  {
    name: "Cross-Platform Mobile App",
    client: "Dollarbird",
    description:
      "Developed cross-platform mobile applications using React Native with integrated REST APIs and MongoDB. Shipped production apps covering e-commerce and booking workflows.",
    tech: ["React Native", "REST API", "MongoDB", "Figma"],
    featured: false,
    gradient: "linear-gradient(135deg, #7b2fff22, #ff006622)",
  },
  {
    name: "Booking & E-Commerce System",
    client: "Dollarbird",
    description:
      "Built end-to-end booking and e-commerce web applications using React.js for the frontend and Node.js + MongoDB for the backend. Focused on scalability and responsive design.",
    tech: ["React.js", "Node.js", "MongoDB", "Express.js", "CSS3"],
    featured: false,
    gradient: "linear-gradient(135deg, #00f5ff22, #00ff8822)",
  },
];
