export const personal = {
  name: "Ammar Yasser",
  fullName: "Ammar Yasser Abdallah",
  role: "Full-Stack Developer",
  focus: "AI-Enabled Applications",
  location: "Alexandria, Egypt",
  availability: "Available for production work",
  email: "ay109543@gmail.com",
  phone: "+20 1000463804",
  whatsapp: "https://wa.me/201000463804",
  github: "https://github.com/AmmarYasser72",
  linkedin: "https://www.linkedin.com/in/ammar-yasser2003",
  cv: "/Ammar_Yasser_Abdallah_CV.pdf",
  heroKicker: "Ammar Yasser - Full-Stack Developer",
  heroTitle: "I build AI-ready web systems for real users.",
  heroSummary:
    "Full-Stack Developer and Computer & Data Science graduate building responsive React interfaces, RESTful APIs, authentication flows, database-backed systems, and AI-enabled academic projects.",
  about:
    "I work across frontend, backend, and AI-assisted product ideas. My strongest practical stack includes React, Next.js, Node.js, Express.js, NestJS, MongoDB, SQL, TypeScript, Python, and modern tooling for real project delivery.",
};

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "Stack", href: "#stack" },
  { label: "Projects", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export const stats = [
  { value: "2+", label: "Years of experience" },
  { value: "10+", label: "Production-style builds" },
  { value: "15+", label: "Core technologies" },
  { value: "2026", label: "AI graduate" },
];

export const techRows = [
  [
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Tailwind CSS",
    "Node.js",
    "Express.js",
    "NestJS",
  ],
  [
    "MongoDB",
    "SQL",
    "MySQL",
    "Socket.IO",
    "Python",
    "scikit-learn",
    "Docker",
    "Postman",
  ],
];

export const buildAreas = [
  {
    title: "Frontend",
    text: "Responsive React and Next.js interfaces with reusable components, hooks, routing, and polished UI flows.",
  },
  {
    title: "Backend APIs",
    text: "Node.js, Express.js, and NestJS services with REST contracts, validation, auth, middleware, and error handling.",
  },
  {
    title: "Dashboards",
    text: "Operator experiences for admins, doctors, booking teams, analytics, roles, and project management workflows.",
  },
  {
    title: "AI Features",
    text: "Python, NLP, RAG concepts, computer vision, ML datasets, and AI-assisted decision workflows.",
  },
  {
    title: "Databases",
    text: "MongoDB, Mongoose, SQL, MySQL schemas, CRUD operations, database design, and secure data access.",
  },
  {
    title: "Integrations",
    text: "Socket.IO, API integrations, OTP flows, JWT, QR tickets, third-party APIs, and deployment-ready tooling.",
  },
];

export const architectureSlides = [
  {
    title: "SaaS Platforms",
    description:
      "Multi-tenant products with role-based access, notifications, analytics, and a clean operator console.",
    tags: ["Multi-tenant", "Auth", "Billing"],
    image: "/project-images/mindguard-nextjs.png",
  },
  {
    title: "Event Operations",
    description:
      "Booking workflows, QR check-in, dashboard insights, event CRUD, and role-based admin management.",
    tags: ["Tickets", "QR", "Dashboard"],
    image: "/project-images/event-management-system.png",
  },
  {
    title: "Clinical Dashboards",
    description:
      "Patient monitoring, doctor workspaces, analytics, messaging, and wellness journeys in one interface.",
    tags: ["Patients", "Analytics", "Chat"],
    image: "/project-images/mindguard-frontend.png",
  },
  {
    title: "Commerce Interfaces",
    description:
      "Product discovery, reusable components, cart flows, checkout screens, and responsive storefronts.",
    tags: ["Products", "Cart", "Checkout"],
    image: "/project-images/exclusive-ecommerce.png",
  },
  {
    title: "API-Driven Apps",
    description:
      "External APIs, search, details pages, responsive content grids, and smooth browsing experiences.",
    tags: ["Search", "API", "Details"],
    image: "/project-images/movies-api.png",
  },
  {
    title: "Backend Services",
    description:
      "Express routes, validation, centralized errors, Postman-tested endpoints, and practical API contracts.",
    tags: ["REST", "Validation", "Postman"],
    image: "/project-images/saraha-api.png",
  },
];

export const featuredProjects = [
  {
    name: "MindGuard NextJS",
    shortName: "MindGuard",
    eyebrow: "Graduation project",
    description:
      "Mental health support platform with patient dashboards, wellness analytics, real-time chat, and doctor monitoring built with Next.js.",
    longDescription:
      "AI-powered mental health ecosystem for real-time stress detection, patient monitoring, doctor workflows, chatbot interaction, role-based access, and WebSocket updates.",
    stack: ["Next.js", "TypeScript", "Tailwind", "Socket.IO", "Healthcare AI"],
    github: "https://github.com/AmmarYasser72/MindGuard_NextJS",
    live: "https://mind-guard-next-js.vercel.app",
    image: "/project-images/mindguard-nextjs.png",
    visual: "mind",
  },
  {
    name: "Event Management System",
    shortName: "EventX Studio",
    eyebrow: "Full-stack platform",
    description:
      "Full-stack event management platform with ticket booking, QR check-in, admin dashboard, and MongoDB backend.",
    longDescription:
      "Includes admin/user roles, JWT authentication, event CRUD, seat selection, QR generation, dashboard insights, and responsive React screens.",
    stack: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    github: "https://github.com/AmmarYasser72/Event-Management-System",
    live: "https://event-management-system-3xxa.vercel.app/",
    image: "/project-images/event-management-system.png",
    visual: "event",
  },
  {
    name: "Exclusive E-Commerce",
    shortName: "Exclusive",
    eyebrow: "Next.js storefront",
    description:
      "Next.js e-commerce storefront built with TypeScript and modern reusable UI components.",
    longDescription:
      "A storefront project centered on product discovery, reusable component structure, TypeScript patterns, and responsive commerce pages.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "E-commerce"],
    github: "https://github.com/AmmarYasser72/Exclusive-E-Commerce",
    live: "https://exclusive-e-commerce-sable.vercel.app/",
    image: "/project-images/exclusive-ecommerce.png",
    visual: "commerce",
  },
  {
    name: "Movies API",
    shortName: "Movies API",
    eyebrow: "API-driven React app",
    description:
      "TMDB-powered React app for browsing movies and TV shows with search, details, and responsive UI.",
    longDescription:
      "Fetches and displays live movie data with reusable components, search, filtering, sorting, details pages, and responsive layouts.",
    stack: ["React", "JavaScript", "TMDB API", "Vite"],
    github: "https://github.com/AmmarYasser72/Movies-API",
    live: "https://movies-api-mu-nine.vercel.app",
    image: "/project-images/movies-api.png",
    visual: "movies",
  },
  {
    name: "MindGuard Frontend",
    shortName: "MindGuard UI",
    eyebrow: "Patient and doctor UI",
    description:
      "React frontend for a mental health platform with patient and doctor dashboards, analytics, and chat flows.",
    longDescription:
      "A Vite React interface focused on patient monitoring screens, doctor dashboards, analytics, chat interactions, and role-focused UX.",
    stack: ["React", "Vite", "Tailwind CSS", "Dashboards"],
    github: "https://github.com/AmmarYasser72/MindGuard-frontend",
    live: "https://mind-guard-frontend-zeta.vercel.app",
    image: "/project-images/mindguard-frontend.png",
    visual: "dashboard",
  },
  {
    name: "Saraha App API",
    shortName: "Saraha API",
    eyebrow: "Backend API",
    description:
      "RESTful backend for anonymous message exchange with routing, validation, middleware, and centralized errors.",
    longDescription:
      "Node.js and Express API practice project tested with Postman, focused on request handling, response structure, and backend data flow.",
    stack: ["Node.js", "Express.js", "REST API", "Postman"],
    github: "https://github.com/AmmarYasser72/Saraha_App-part5",
    live: "",
    image: "/project-images/saraha-api.png",
    visual: "api",
  },
];

export const githubCatalog = [
  "MindGuard_NextJS",
  "Event-Management-System",
  "MindGuard-frontend",
  "Exclusive-E-Commerce",
  "Movies-API",
  "machine-translation-NLP-project",
  "Dockerfile-and-Data-Analysis-with-Popular-Books-Dataset",
  "PatternRecognition1",
  "TypeScript-OOP",
  "Saraha_App-part5",
  "start-framework-React",
  "product-landing-page-website",
  "Mealify-website",
  "Weather-website",
  "Smart-Login-System",
  "DevFolio",
].map((name) => ({
  name,
  url: `https://github.com/AmmarYasser72/${name}`,
}));

export const allProjects = [
  {
    name: "Mind Guard - AI Graduation Project",
    category: "Project Experience",
    stack: "Next.js, TypeScript, Flutter, NestJS, MongoDB, Socket.IO, Python, AI concepts",
    repo: "https://github.com/AmmarYasser72/MindGuard_NextJS",
  },
  {
    name: "Event Management System (EventX Studio)",
    category: "Project Experience",
    stack: "React, Vite, Node.js, Express.js, MongoDB, Tailwind CSS, JWT",
    repo: "https://github.com/AmmarYasser72/Event-Management-System",
  },
  {
    name: "Saraha App - Backend API",
    category: "Project Experience",
    stack: "Node.js, Express.js, REST APIs, Postman",
    repo: "https://github.com/AmmarYasser72/Saraha_App-part5",
  },
  {
    name: "Movies API Website",
    category: "Project Experience",
    stack: "React, JavaScript, API integration, Axios/Fetch",
    repo: "https://github.com/AmmarYasser72/Movies-API",
  },
  {
    name: "Exclusive E-Commerce",
    category: "Project Experience",
    stack: "Next.js, TypeScript, Tailwind CSS, storefront UI",
    repo: "https://github.com/AmmarYasser72/Exclusive-E-Commerce",
  },
  {
    name: "Smart Login",
    category: "Frontend Projects",
    stack: "HTML, CSS, JavaScript, form validation, authentication UI",
    repo: "https://ammaryasser72.github.io/Smart-Login-System/",
  },
  {
    name: "Weather",
    category: "Frontend Projects",
    stack: "HTML, CSS, JavaScript, API integration, responsive layout",
    repo: "https://ammaryasser72.github.io/Weather-website/",
  },
  {
    name: "Bakery",
    category: "Frontend Projects",
    stack: "HTML, CSS, responsive layout",
    repo: "https://ammaryasser72.github.io/Bakery-website/",
  },
  {
    name: "DevFolio",
    category: "Frontend Projects",
    stack: "HTML, CSS, Bootstrap, responsive sections",
    repo: "https://ammaryasser72.github.io/DevFolio/",
  },
  {
    name: "Fokir",
    category: "Frontend Projects",
    stack: "HTML, CSS, responsive layout",
    repo: "https://ammaryasser72.github.io/fokir-personal-portfolio-website/",
  },
  {
    name: "Mealify",
    category: "Frontend Projects",
    stack: "HTML, CSS, responsive layout",
    repo: "https://ammaryasser72.github.io/Mealify-website/",
  },
  {
    name: "Product Landing",
    category: "Frontend Projects",
    stack: "HTML, CSS, responsive layout",
    repo: "https://ammaryasser72.github.io/product-landing-page-website/",
  },
];

export const journey = [

  {
    year: "2023",
    title: "Frontend Foundations",
    text: "Built responsive web interfaces using HTML, CSS, JavaScript, Bootstrap, React, and Tailwind CSS, focusing on reusable components, API integration, and modern UI development.",
  },
  {
    year: "2024",
    title: "Backend Development",
    text: "Developed scalable backend services with Node.js, Express.js, and MongoDB, implementing REST APIs, authentication, database design, and secure server-side workflows.",
  },
  {
    year: "2025",
    title: "Full-Stack Systems",
    text: "Delivered end-to-end web applications with React, Next.js, Node.js, NestJS, and MongoDB, building complete authentication flows, dashboards, real-time features, and deployment-ready solutions.",
  },
  {
    year: "2026",
    title: "AI-Enabled Applications",
    text: "Graduated from Computers and Data Science, AI Department, while shipping MindGuard and production-style full-stack interfaces.",
  },
  
];

export const services = [
  "React dashboards",
  "REST API development",
  "Authentication flows",
  "AI-enabled prototypes",
  "Responsive landing pages",
  "Database-backed systems",
];
