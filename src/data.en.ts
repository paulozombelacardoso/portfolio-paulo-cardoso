import { Profile, StackCategory, Project, Experience, EducationItem, CertificateItem } from "./data";

export const profileEn: Profile = {
  name: "Paulo Cardoso",
  title: "Full-Stack Software Developer",
  lead: "I turn real problems into complete digital products, from the interface to the infrastructure in production.",
  rotatingLeads: [],
  shortBio:
    "I build websites, web applications and internal systems for companies in Angola, and study Software Engineering at 42 Luanda.",
  location: "Luanda, Angola",
  email: "paulozombelacardoso@gmail.com",
  phone: "+244 943 126 619",
  github: "paulozombelacardoso",
  githubUrl: "https://github.com/paulozombelacardoso",
  linkedin: "https://www.linkedin.com/in/paulo-cardoso-99772835b/",
  leetcode: "https://leetcode.com/u/PaulCard123/",
  codeforces: "https://codeforces.com/profile/Sunjinwoo42",
  photo: "photo.webp",
  cvFile: "cv/Paulo_Cardoso_CV_EN.pdf",
  cvDownload: "Paulo_Cardoso_CV_EN.pdf"
};

export const stackCategoriesEn: StackCategory[] = [
  {
    name: "Frontend",
    iconName: "Layout",
    description: "Responsive interfaces and API integration",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS"
    ]
  },
  {
    name: "Backend",
    iconName: "Server",
    description: "APIs, authentication and software architecture",
    items: [
      "Node.js",
      "NestJS",
      "Express.js",
      "REST APIs",
      "JWT",
      "OAuth2"
    ]
  },
  {
    name: "Databases",
    iconName: "Database",
    description: "Data modelling and management",
    items: [
      "PostgreSQL",
      "MariaDB",
      "MongoDB",
      "SQL",
      "Prisma ORM",
      "TypeORM"
    ]
  },
  {
    name: "DevOps & infrastructure",
    iconName: "Terminal",
    description: "Environments, networking and systems administration",
    items: [
      "Linux",
      "Docker",
      "Docker Compose",
      "Nginx",
      "Bash",
      "Git & GitHub",
      "Windows Server",
      "Networking"
    ]
  },
  {
    name: "Other technologies",
    iconName: "Sparkles",
    description: "Applied AI, systems programming and visual communication",
    items: [
      "Gemini & Anthropic APIs",
      "Semantic search",
      "C",
      "C++",
      "C#",
      "Motion design"
    ]
  }
];

export const projectsEn: Project[] = [
  {
    id: "emoi",
    name: "EMO.I",
    subtitle: "Online catalogue for tech products",
    category: "Web product",
    status: "completed",
    featured: true,
    summary: "Catalogue website for an Angolan tech brand: categories, search, promotions and direct ordering through WhatsApp.",
    coverImage: "projects/emoi.webp",
    videoUrl: "motion/emoi.mp4",
    galleryImages: [
      "projects/emoi.webp",
      "projects/emoi-mobile.webp"
    ],
    problem: "EMO.I needed an online storefront where customers could explore the catalogue and reach the team quickly, with no cart or online payments.",
    contribution: [
      "Built the interface and navigation for desktop and mobile",
      "Structured the catalogue by category, highlights and promotions",
      "Integrated WhatsApp ordering with product, price and link pre-filled",
      "Created the motion design for the brand presentation video"
    ],
    architecture: "Next.js application with product images served from Supabase, an admin area and deployment on Vercel.",
    features: [
      "Catalogue with Gaming, Smart Home, 3D Printing and Tools categories",
      "Product search, promotions and highlighted products",
      "International orders explained in four steps",
      "Partners, moments and tech tips sections"
    ],
    tech: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Supabase",
      "Vercel"
    ],
    learnings: "",
    demo: "https://www.emoinovador.com/"
  },
  {
    id: "mambos",
    name: "Mambos de Saúde",
    subtitle: "Catalogue of healthcare supplies and equipment",
    category: "Web product",
    status: "completed",
    featured: true,
    summary: "Catalogue website for medical supplies, hospital, physiotherapy and dental equipment, with ordering through WhatsApp.",
    coverImage: "projects/mambos.webp",
    videoUrl: "motion/mambos.mp4",
    galleryImages: [
      "projects/mambos.webp",
      "projects/mambos-mobile.webp"
    ],
    problem: "A healthcare business already selling online needed to present its products clearly and simplify ordering for customers, professionals, students and institutions.",
    contribution: [
      "Built the website and its responsive interface",
      "Organised products by speciality and promotion",
      "Designed a three-step ordering flow completed on WhatsApp",
      "Created the motion design for the vertical promotional video"
    ],
    architecture: "Next.js application styled with Tailwind CSS, with an admin area and deployment on Vercel.",
    features: [
      "Catalogue with category filters and search",
      "Products with price, promotion or price on request",
      "Pre-written order message with product and price",
      "Partners, health tips and contact sections"
    ],
    tech: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Vercel"
    ],
    learnings: "",
    demo: "https://www.mambosdesaude.com/"
  },
  {
    id: "kupala",
    name: "Kupala Solution",
    subtitle: "Company website and lead generation",
    category: "Web product",
    status: "completed",
    featured: true,
    summary: "Kupala Solution’s website: it presents the services, shows past work and turns visits into quote requests.",
    coverImage: "projects/kupala.webp",
    videoUrl: "motion/kupala.mp4",
    galleryImages: [
      "projects/kupala.webp",
      "projects/kupala-mobile.webp"
    ],
    problem: "Kupala needed to present its services clearly, apply its new visual identity and receive well-structured quote requests.",
    contribution: [
      "Full-stack development of the website, from interface to deployment",
      "Applied the brand identity across the whole page",
      "Built a validated form that sends the request straight to WhatsApp",
      "Created the motion design for the company video"
    ],
    architecture: "Single-page website in Next.js and TypeScript, with React components, Tailwind CSS styling and deployment on Vercel.",
    features: [
      "Six services, each detailing what is included",
      "Project cases with need, solution and technologies",
      "Validated quote form",
      "Layout adapted to phone, tablet and desktop"
    ],
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Vercel"
    ],
    learnings: "",
    demo: "https://kupala-solution.vercel.app/"
  },
  {
    id: "dsmvaz-attendance",
    name: "DMS VAZ Attendance",
    subtitle: "QR Code attendance tracking",
    category: "Internal system",
    status: "in_development",
    featured: true,
    summary: "Web system to digitise attendance records for D.S.M.VAZ’s Human Resources, previously kept on paper.",
    coverImage: "projects/dsmvaz.webp",
    galleryImages: [
      "projects/dsmvaz.webp",
      "projects/dsmvaz-mobile.webp"
    ],
    problem: "Paper attendance records make it hard to look up history, validate entries and exits, and prepare reports.",
    contribution: [
      "In progress: replacing paper records with digital ones",
      "Planned the solution with individual QR Codes and an admin dashboard",
      "Developing the web application"
    ],
    architecture: "Next.js application with server-side validation of records, revocable QR codes and permissions enforced at database level.",
    features: [
      "Entry and exit records by QR Code",
      "Audited history",
      "PDF and Excel reports",
      "Access limited to authorised users"
    ],
    tech: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Supabase",
      "QR Code"
    ],
    learnings: "",
    demo: "https://dsmvaz.vercel.app/"
  },
  {
    id: "dms-print",
    name: "DMS Print",
    subtitle: "Centralised printing for the company",
    category: "Internal system",
    status: "in_development",
    featured: true,
    summary: "A solution for sending documents to print from the browser, designed to reduce reliance on each computer’s setup.",
    coverImage: "projects/dmsprint.webp",
    galleryImages: [
      "projects/dmsprint.webp",
      "projects/dmsprint-mobile.webp"
    ],
    problem: "Shared printing on Windows caused recurring communication and driver installation issues on D.S.M.VAZ’s computers.",
    contribution: [
      "Diagnosed the network printing issues",
      "Proposed an architecture for a centralised printing solution",
      "Developing the web application for sending documents"
    ],
    architecture: "Next.js web interface with accounts created by the administrator. The centralised printing architecture is under development.",
    features: [
      "Send documents to print from the browser",
      "Accounts managed by the administrator"
    ],
    tech: [
      "Next.js",
      "React",
      "Tailwind CSS"
    ],
    learnings: "",
    demo: "https://dms-print-web.vercel.app/"
  },
  {
    id: "pharmia",
    name: "PharmIA",
    subtitle: "AI-powered pharmaceutical search",
    category: "Full-stack & AI",
    status: "completed",
    featured: true,
    summary: "Full-stack application that finds pharmaceutical products from symptoms described in natural language.",
    coverImage: "projects/pharmia.webp",
    problem: "Keyword search fails when people describe how they feel rather than a product name. The application interprets intent without replacing advice from a health professional.",
    contribution: [
      "React interface integrated with the API",
      "Express REST API organised in MVC",
      "Semantic search with embeddings and cosine similarity",
      "JWT authentication and email verification"
    ],
    architecture: "React frontend and Express API in MVC. Descriptions are turned into embeddings with Google Gemini, compared by cosine similarity with the products in MongoDB, and the answer is returned as structured JSON.",
    features: [
      "Interprets symptoms in everyday language",
      "Suggests the five closest products",
      "Structured JSON answers generated by Gemini",
      "User sign-up with an email verification code"
    ],
    tech: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Google Gemini",
      "JWT"
    ],
    learnings: "Working with embeddings, getting structured answers from generative models and separating responsibilities across layers.",
    github: "https://github.com/paulozombelacardoso/PharmIA"
  },
  {
    id: "discover-angola",
    name: "Discover Angola",
    subtitle: "Smart Tourism & AI Platform",
    category: "Full Stack & AI",
    status: "completed",
    featured: false,
    summary:
      "Technological platform promoting sustainable tourism and destination discovery in Angola, integrating AI-assisted search and verified local guide bookings.",
    coverImage: "Discover_Angola/Discover_Angola.jpg",
    videoUrl: "Discover_Angola/Discover_Angola.mp4",
    problem:
      "Travelers face difficulties identifying authentic experiences, safe routes, and credentialed local guides in Angola due to fragmented tourism data.",
    architecture:
      "Modular web architecture integrating AI APIs for personalized contextual recommendations tailored to each visitor's interests.",
    features: [
      "Interactive catalog of destinations, provinces, and cultural experiences in Angola",
      "AI-assisted search providing personalized travel recommendations",
      "Direct connection with verified local tour guides",
      "Modern responsive interface with fast category filtering"
    ],
    tech: ["TypeScript", "React", "Node.js", "AI APIs", "REST API", "Tailwind CSS"],
    learnings:
      "Designing socially impactful technological solutions, integrating AI models into user workflows, and optimizing media assets for high load speeds."
  },
  {
    id: "inception",
    name: "Inception",
    subtitle: "Containerized Infrastructure (42 Luanda)",
    category: "DevOps & Infra",
    status: "completed",
    featured: false,
    summary:
      "Multi-service infrastructure orchestrated with Docker Compose, composed of TLS-secured Nginx, WordPress, and MariaDB in a strict Linux environment.",
    coverImage: "inception/Inception-poster.webp",
    videoUrl: "inception/Inception.webm",
    problem:
      "Ensure reproducible, isolated, and secure orchestration of web services in Linux, adhering to 42's standard of building custom images without pre-built Docker Hub images.",
    architecture:
      "Dedicated Debian/Alpine Dockerfiles per service, closed internal bridge network, persistent host volumes, and secured secret environment variables.",
    features: [
      "Nginx server configured with TLS v1.2/v1.3 protocol and SSL termination",
      "Optimized WordPress service running on dedicated php-fpm",
      "MariaDB database with persistence on dedicated host volumes",
      "Strict network isolation and automated bootstrap via Bash entrypoints"
    ],
    tech: ["Docker", "Docker Compose", "Linux", "Nginx", "MariaDB", "WordPress", "Bash"],
    learnings:
      "In-depth Linux systems administration, container network design, TLS certificate management, and Infrastructure as Code (IaC) principles.",
    github: "https://github.com/paulozombelacardoso/Inception"
  },
  {
    id: "proteja-imel",
    name: "PROTEJA — Insurance Management",
    subtitle: "Academic Capstone Project (IMEL)",
    category: "Information systems",
    status: "completed",
    featured: false,
    summary:
      "Information system for policy issuance, policyholder tracking, and claims management, successfully developed and defended before the IMEL technical jury.",
    coverImage: "IMEL/ProjectoFimCurso_Proteja.jpg",
    galleryImages: ["IMEL/ProjectoFimCurso_Proteja.jpg", "IMEL/imel-fachada.webp"],
    problem:
      "Need to modernize and automate operational workflows for insurance mediation and claims processing, replacing manual error-prone spreadsheets.",
    architecture:
      "Relational database modeling following strict normalization rules, parameterized premium calculation, and daily administrative operation interface.",
    features: [
      "Structured registration and issuance of insurance policies",
      "Full lifecycle management for claims and indemnities",
      "Relational data modeling and process reporting",
      "Defended in IMEL’s final professional aptitude exam, graded 18 out of 20"
    ],
    tech: ["Relational Databases", "Data Modeling", "SQL", "Information Systems", "Process Analysis"],
    learnings:
      "Translating business requirements and regulatory frameworks into efficient software models, bridging management skills with systems engineering."
  },
  {
    id: "minishell",
    name: "Minishell",
    subtitle: "POSIX Unix Shell in C (42 Luanda)",
    category: "Systems & C/C++",
    status: "completed",
    featured: false,
    summary:
      "C implementation of a Unix shell supporting binary execution, chained pipelines, I/O redirections, and POSIX signal handling.",
    coverImage: "Minishell/MINISHELL-poster.webp",
    videoUrl: "Minishell/MINISHELL.mp4",
    problem:
      "Deeply understand the internal operation of a POSIX command interpreter: process lifecycles, signal management, and syntactic parsing without high-level libraries.",
    architecture:
      "Pipeline divided into lexical analyzer (tokenizer), syntax parser command generator, multiprocess executor (fork, execve, waitpid), and file descriptor management (pipe, dup2).",
    features: [
      "Execution of system commands via PATH and built-in internal commands (cd, echo, pwd, export, unset, env, exit)",
      "Chained pipelines (|) with concurrent file descriptor management",
      "Input/output redirections (<, >, >>) and heredoc (<<)",
      "Resilient signal handling (SIGINT, SIGQUIT) and zombie process prevention"
    ],
    tech: ["C", "Unix / POSIX", "Process Management", "File Descriptors", "Signals", "Makefile"],
    learnings:
      "Low-level concurrent programming in POSIX systems, memory leak prevention (valgrind), and precise file descriptor manipulation."
  },
  {
    id: "ft_irc",
    name: "ft_irc",
    subtitle: "RFC 1459 IRC Server in C++ (42 Luanda)",
    category: "Systems & C/C++",
    status: "completed",
    featured: false,
    summary:
      "Real-time chat server built to RFC 1459/2812 IRC specifications, featuring non-blocking I/O multiplexing via poll() syscall.",
    coverImage: "ft_irc/arquitectura.webp",
    problem:
      "Handle dozens of clients simultaneously across network sockets asynchronously, ensuring the server never blocks waiting for user data.",
    architecture:
      "Centralized event loop based on I/O multiplexing (poll()), with an object-oriented C++98 design comprising Server, Client, Channel, and CommandHandler.",
    features: [
      "Password authentication and Nickname/Username registration",
      "Public and private channel creation with specific modes (+i, +t, +k, +o, +l)",
      "Private messaging, broadcast channels, and moderation commands (KICK, INVITE, MODE)",
      "Non-blocking multiplexing for multiple concurrent clients"
    ],
    tech: ["C++98", "TCP/IP Sockets", "Multiplexing (poll)", "IRC Protocol", "Networking"],
    learnings:
      "Low-level TCP/IP network communication, packet fragmentation, and strict implementation of standard communication protocols."
  },
  {
    id: "cub3d",
    name: "Cub3D",
    subtitle: "Raycasting Graphic Engine in C (42 Luanda)",
    category: "Systems & C/C++",
    status: "completed",
    featured: false,
    summary:
      "Interactive real-time 3D graphic engine in C based on the raycasting algorithm, inspired by the classic Wolfenstein 3D game.",
    coverImage: "Cub3D/cub3D-poster.webp",
    videoUrl: "Cub3D/cub3D.mp4",
    problem:
      "Project and render an interactive 3D environment from a 2D map grid in real time with a consistently high frame rate.",
    architecture:
      "DDA (Digital Differential Analysis) algorithm for ray-wall intersections, vertical texture mapping by sampling, and camera vector mathematics.",
    features: [
      "Real-time rendering powered by the DDA raycasting algorithm",
      "XPM texture mapping and customizable ceiling and floor colors",
      "Strict map file parser and validator (.cub)",
      "First-person player movement with collision detection"
    ],
    tech: ["C", "Raycasting", "MiniLibX", "Linear Algebra", "Memory Management"],
    learnings:
      "Applied mathematics in computer graphics, pixel buffer optimization, and rigorous memory management in C."
  }
];

export const experiencesEn: Experience[] = [
  {
    id: "kupala",
    role: "Full-Stack Developer (Freelancer)",
    company: "Kupala Solution",
    companyLogo: "kupala/kupala-perfil-verde.png",
    period: "06/2024 – Present",
    location: "Luanda, Angola",
    summary: "Building websites, web applications and management systems for companies and small businesses, from interface to deployment.",
    bullets: [
      "Responsive interfaces in React, Next.js and Tailwind CSS for live products such as EMO.I, Mambos de Saúde and the Kupala website.",
      "REST APIs in NestJS and TypeScript, integrated with the frontend.",
      "JWT and OAuth2 authentication, data validation and CSRF protection.",
      "PostgreSQL database modelling with Prisma ORM.",
      "Docker containers, deployment and production environment configuration.",
      "Motion design to present the products built."
    ],
    tech: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "NestJS",
      "Node.js",
      "PostgreSQL",
      "Prisma ORM",
      "Docker"
    ],
    photos: [
      "projects/kupala.webp",
      "projects/emoi.webp",
      "projects/mambos.webp"
    ]
  },
  {
    id: "dsmvaz",
    role: "IT Support / IT Consultant",
    company: "D.S.M.VAZ (DMS VAZ)",
    companyLogo: "projects/dsmvaz-logo.webp",
    period: "Current",
    location: "Luanda, Angola",
    summary: "Supporting and improving the IT infrastructure and internal processes of a freight forwarding and customs brokerage company.",
    bullets: [
      "Infrastructure: network survey and documentation, connectivity troubleshooting, and analysis of users, permissions and shared folders on Windows Server.",
      "Support: configuration and troubleshooting of employees’ Windows computers.",
      "Printing: set-up of shared network printers and resolution of communication and driver failures.",
      "Corporate services: diagnosis of the company domain and email, including DNS and hosting analysis, and support in restoring the services.",
      "In development: QR Code attendance web system to replace the paper records used by Human Resources.",
      "In development: DMS Print, a centralised printing solution based on my own architecture proposal."
    ],
    tech: [
      "Windows Server",
      "Networking",
      "DNS",
      "Technical Support",
      "Next.js",
      "Systems Analysis"
    ],
    photos: [
      "projects/dsmvaz.webp",
      "projects/dmsprint.webp"
    ]
  },
  {
    id: "hackathon-tourism",
    role: "Winning Team Member",
    company: "AI for Sustainable Tourism Hackathon",
    period: "2026",
    location: "UNDP & Ministry of Tourism of Angola",
    summary:
      "Member of the winning team that designed an AI-powered solution to promote sustainable tourism and local economies in Angola.",
    bullets: [
      "Contributed to technical solution design and rapid prototyping of the smart tourism platform.",
      "Contributed to the software architecture and AI features focused on visitor experience.",
      "Took part in analysing tourism data to generate recommendations for travellers and decision-makers.",
      "Presented the solution to an expert jury as part of the winning team."
    ],
    tech: ["Artificial Intelligence", "Software Architecture", "Data Analysis", "Agile Prototyping"],
    photos: [
      "hackton_Turismo/fts/1.jpg",
      "hackton_Turismo/fts/2.jpg",
      "hackton_Turismo/fts/3.jpg",
      "hackton_Turismo/fts/4.jpg",
      "hackton_Turismo/fts/5.jpg"
    ],
    certificateFile: "certificates/1785149446894.jpg",
    certificateLabel: "Certificate of Successful Participation — Sustainable Tourism Hackathon"
  },
  {
    id: "tigra-cubs",
    role: "Winning Team Member",
    company: "Tigra Cubs — AI Innovation Bootcamp",
    period: "07/2026",
    location: "Luanda, Angola",
    summary:
      "Member of the winning team in an intensive innovation bootcamp, developing an AI-driven solution selected for business incubation.",
    bullets: [
      "Analyzed technical problems and modeled an AI-supported value proposition.",
      "Contributed directly to the technical architecture of the solution.",
      "Presented the project before an evaluation panel, resulting in incubation selection.",
      "Applied agile product development methodologies in a multidisciplinary team."
    ],
    tech: ["Artificial Intelligence", "Innovation", "Technical Architecture", "Incubation"],
    photos: [
      "hackton_Tigra/1.webp",
      "hackton_Tigra/2.webp",
      "hackton_Tigra/3.webp",
      "hackton_Tigra/4.webp"
    ],
    certificateFile: "certificates/TigraCubs.jpg",
    certificateLabel: "Tigra Cubs 2026 Certificate — Starts with You"
  }
];

export const educationListEn: EducationItem[] = [
  {
    school: "42 Luanda",
    degree: "Software Engineering",
    period: "06/2025 – In progress",
    description:
      "Intensive practical training focused on real-world projects and collaborative peer-to-peer learning.",
    bullets: [
      "Algorithms, data structures, and low-level programming in C and C++",
      "Unix/Linux operating systems, concurrency, processes, and networking",
      "Software architecture and containerised infrastructure with Docker",
      "Technical autonomy, methodical debugging, and complex problem-solving"
    ]
  },
  {
    school: "Instituto Médio de Economia de Luanda (IMEL)",
    degree: "Technical Diploma in Management Informatics (upper secondary)",
    period: "Completed in 2024",
    description:
      "Technical education combining information technology, business management, and business process organization.",
    bullets: [
      "Relational databases and information system modeling",
      "Computer networks, infrastructure, and systems administration",
      "Programming applied to business management and process automation",
      "Final professional aptitude exam graded 18 out of 20"
    ]
  }
];

export const certificatesListEn: CertificateItem[] = [
  {
    id: "cert-english",
    title: "English for Career Development MOOC",
    issuer: "OPEN MOOCs / U.S. Dept of State & FHI 360",
    date: "04/2026",
    file: "certificates/English.jpg",
    isImage: true,
    thumbnail: "certificates/English.jpg"
  },
  {
    id: "cert-node-ai",
    title: "Node.js with Generative AI in Practice",
    issuer: "Rocketseat",
    date: "2026",
    file: "certificates/Certificate_Node.js com IA Generativa na prática.pdf",
    thumbnail: "certificates/thumb_node_ai.jpg"
  },
  {
    id: "cert-turismo",
    title: "Sustainable Tourism Hackathon (Winning Team)",
    issuer: "Government of Angola, MinTur, UNDP, 42 Luanda",
    date: "2026",
    file: "certificates/1785149446894.jpg",
    isImage: true,
    thumbnail: "certificates/1785149446894.jpg"
  },
  {
    id: "cert-tigra",
    title: "Tigra Cubs AI Innovation Bootcamp",
    issuer: "Refriango / Tigra Cubs",
    date: "07/2026",
    file: "certificates/TigraCubs.jpg",
    isImage: true,
    thumbnail: "certificates/TigraCubs.jpg"
  },
  {
    id: "cert-imel",
    title: "Management Informatics Technician Diploma",
    issuer: "Instituto Médio de Economia de Luanda (IMEL)",
    date: "06/2024",
    file: "certificates/imel-certificado.webp",
    isImage: true,
    thumbnail: "certificates/imel-certificado.webp"
  },
  {
    id: "cert-time",
    title: "Time Management Professional Certificate",
    issuer: "Rocketseat",
    date: "2026",
    file: "certificates/Certificado_Gestão de Tempo.pdf",
    thumbnail: "certificates/thumb_gestao_tempo.jpg"
  },
  {
    id: "cert-42",
    title: "Academic Transcript 42 Luanda",
    issuer: "42 Luanda / 42 Network",
    date: "In progress",
    file: "certificates/42_transcript.pdf",
    thumbnail: "certificates/thumb_42_transcript.jpg"
  }
];
