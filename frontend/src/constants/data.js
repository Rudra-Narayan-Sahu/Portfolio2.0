// Portfolio data grounded strictly in frontend/About.md

export const navLinks = [
  { name: 'Home', to: 'hero' },
  { name: 'About', to: 'about' },
  { name: 'Projects', to: 'projects' },
  { name: 'Skills', to: 'skills' },
  { name: 'DSA & Leadership', to: 'dsa' },
  { name: 'Education & Content', to: 'editorial' },
  { name: 'Contact', to: 'contact' },
];

export const personalInfo = {
  brandFirst: 'Rudra',
  brandSecond: 'Sahu',
  name: 'Rudra Narayan Sahu',
  shortName: 'Rudra',
  roleLine: 'Software Developer · AI/ML Engineer · Competitive Programmer',
  tagline: 'Building Software. Exploring Intelligence. Solving Problems.',
  heroSubtitle:
    'A Software Developer & AI/ML Engineer based in Odisha, India.',
  email: 'rudrasahu9007@gmail.com',
  location: 'Gunupur / Berhampur, Odisha, India',
  university: 'GIET University, Gunupur, Odisha',
  degree: 'B.Tech in Computer Science and Engineering (AI & ML)',
  academicStatus: 'Third Year, Sixth Semester',
  targetRoles: [
    'Software Development Engineer',
    'AI/ML Engineer',
    'AI Engineer',
    'Backend Software Engineer',
  ],
  links: {
    github: 'https://github.com/Rudra-Narayan-Sahu',
    linkedin: 'https://www.linkedin.com/in/rudra-narayan-sahu-16a946328/',
    leetcode: 'https://leetcode.com/u/Rudranarayansahu18/',
    youtube: 'https://www.youtube.com/@RudraAICollege',
    email: 'mailto:rudrasahu9007@gmail.com',
    resume: '#contact', // Replace with hosted resume PDF URL before publishing
  },
};

export const aboutContent = {
  headingHighlightBefore: 'I Design & Build',
  headingHighlightAccent: 'Intelligent Software',
  headingHighlightAfter: '& Scalable Systems',
  paragraphs: [
    "I'm a Computer Science and Engineering undergraduate specializing in Artificial Intelligence and Machine Learning at GIET University.",
    'I enjoy building practical software applications, exploring intelligent systems, solving challenging programming problems, and understanding how scalable software is designed and developed.',
    'My technical interests span full-stack development, backend engineering, machine learning, Generative AI, and multi-agent systems. I enjoy taking ideas from concept to implementation, combining solid engineering principles with intelligent technologies to build meaningful applications.',
    'Beyond development, I actively contribute to the developer community as a Competitive Programming Co-Lead at GDG on Campus GIET University. I believe in learning by building, experimenting with new technologies, and continuously improving my engineering skills.',
  ],
};

export const projectCategories = [
  { id: 'all', label: 'All Projects' },
  { id: 'ai', label: 'AI / ML & Agentic' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'vision', label: 'Computer Vision' },
];

export const projects = [
  {
    id: 1,
    title: 'Multi-Agent RAG Research Assistant',
    shortDesc:
      'Intelligent research assistant combining hybrid document retrieval, web search, and multi-agent orchestration.',
    description:
      'A flagship AI engineering system that combines document retrieval, live web search, and specialized LangGraph agents to generate contextual, source-backed research responses.',
    category: 'Agentic AI · Generative AI · Backend',
    filterGroup: 'ai',
    status: 'Completed',
    featured: true,
    tech: [
      'Python',
      'FastAPI',
      'LangChain',
      'LangGraph',
      'Qdrant',
      'PostgreSQL',
      'Groq LLM',
      'Tavily',
      'BM25 Hybrid Search',
    ],
    features: [
      'Multi-format ingestion (PDF, DOCX, PPTX, HTML) with semantic chunking',
      'Vector + BM25 hybrid retrieval with intelligent query routing',
      'Multi-agent orchestration: Supervisor, RAG, Web Search, Research, Tool & Response agents',
      'Conversational & long-term memory, LangGraph checkpointing, and source citations',
    ],
    contribution:
      'Architected the end-to-end FastAPI backend, LangGraph multi-agent state graph, Qdrant hybrid retrieval pipeline, and PostgreSQL persistence layer.',
    github: 'https://github.com/Rudra-Narayan-Sahu',
    live: null,
  },
  {
    id: 2,
    title: 'GDG CodeNation',
    shortDesc:
      'Competitive programming platform helping students practice DSA problems and participate in coding activities.',
    description:
      'A full-stack competitive programming and DSA practice platform built for campus developers to solve curated problems, run code online, and track coding progress.',
    category: 'Full-Stack · Competitive Programming',
    filterGroup: 'fullstack',
    status: 'Deployed',
    featured: true,
    tech: [
      'React.js',
      'Node.js',
      'Express.js',
      'MySQL',
      'JWT Auth',
      'Online Code Execution',
    ],
    features: [
      'JWT-based user authentication and role-separated admin dashboard',
      'Online code execution workflow with structured test case evaluation',
      'Admin problem creation, editing, and test case management',
    ],
    contribution:
      'Built the full-stack React + Express + MySQL architecture, authentication flow, admin problem management, and online execution integration.',
    github: 'https://github.com/Rudra-Narayan-Sahu',
    live: 'https://gdgcodenation.vercel.app/',
  },
  {
    id: 3,
    title: 'Video Conference Application',
    shortDesc:
      'Real-time video communication web application powered by WebRTC peer connections and Socket.IO signaling.',
    description:
      'A full-stack real-time video conferencing platform enabling peer-to-peer video calls, live signaling via Socket.IO, and authenticated room access.',
    category: 'Full-Stack · Real-Time Communication',
    filterGroup: 'fullstack',
    status: 'Deployed',
    featured: true,
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'WebRTC', 'Socket.IO', 'JWT'],
    features: [
      'Real-time peer-to-peer audio and video communication over WebRTC',
      'Low-latency Socket.IO room signaling and session state management',
      'JWT-secured user authentication and REST API backend architecture',
    ],
    contribution:
      'Implemented WebRTC peer connection negotiation, Socket.IO signaling events, JWT authentication, and responsive call controls.',
    github: 'https://github.com/Rudra-Narayan-Sahu',
    live: 'https://video-conference-eta.vercel.app/',
  },
  {
    id: 4,
    title: 'Car Reselling Platform',
    shortDesc:
      'Used-car marketplace featuring budget & fuel-type recommendations, Redis caching, and TiDB storage.',
    description:
      'A full-stack used-car marketplace engineered for fast vehicle discovery, preference-based recommendations, Super Admin inventory control, and WhatsApp integration.',
    category: 'Full-Stack · Backend · System Design',
    filterGroup: 'fullstack',
    status: 'Completed',
    featured: false,
    tech: [
      'React / Next.js',
      'REST APIs',
      'TiDB',
      'Redis',
      'WhatsApp Business Cloud API',
    ],
    features: [
      'Browse vehicles by category with dedicated specification detail views',
      'Budget-based and fuel-type vehicle recommendation filtering',
      'Super Admin authentication to add, edit, and manage car listings',
      'Redis caching and TiDB query optimization + WhatsApp Business Cloud API inquiries',
    ],
    contribution:
      'Designed the relational TiDB schema, Redis caching strategy, recommendation queries, Super Admin CRUD APIs, and WhatsApp inquiry workflow.',
    github: 'https://github.com/Rudra-Narayan-Sahu',
    live: null,
  },
  {
    id: 5,
    title: 'Neural Style Transfer',
    shortDesc:
      'Artistic image transformation system using Convolutional Neural Networks and Adaptive Instance Normalization.',
    description:
      'A deep learning computer vision pipeline that transfers artistic textures and styles onto content images using Adaptive Instance Normalization (AdaIN).',
    category: 'Deep Learning · Computer Vision',
    filterGroup: 'vision',
    status: 'Completed',
    featured: false,
    tech: ['Python', 'Deep Learning', 'CNN', 'AdaIN', 'Computer Vision'],
    features: [
      'Content and style feature extraction via deep CNN encoders',
      'Adaptive Instance Normalization (AdaIN) feature alignment',
      'Artistic style synthesis preserving structural content fidelity',
    ],
    contribution:
      'Implemented the CNN feature pipeline, AdaIN style-content normalization layer, and image synthesis workflow in Python.',
    github: 'https://github.com/Rudra-Narayan-Sahu',
    live: null,
  },
  {
    id: 6,
    title: 'Resume Analyzer',
    shortDesc:
      'AI-powered recruitment assistant evaluating candidate resumes against job descriptions with match scoring.',
    description:
      'An NLP recruitment evaluation system that parses candidate resumes, compares them against target job descriptions, and computes structured skill-match scores.',
    category: 'Artificial Intelligence · NLP',
    filterGroup: 'ai',
    status: 'Completed',
    featured: false,
    tech: ['Python', 'NLP', 'Machine Learning', 'FastAPI'],
    features: [
      'Automated resume text extraction and preprocessing',
      'Job description requirement parsing and skill matching',
      'Resume relevance scoring and candidate evaluation insights',
    ],
    contribution:
      'Built the resume extraction pipeline, NLP skill-matching logic, and relevance scoring engine.',
    github: 'https://github.com/Rudra-Narayan-Sahu',
    live: null,
  },
  {
    id: 7,
    title: 'IntelliClass AI',
    shortDesc:
      'Intelligent classroom attendance automation combining facial recognition and voice verification.',
    description:
      'An automated attendance management system built with computer vision and voice recognition to identify students reliably and streamline classroom records.',
    category: 'AI · Computer Vision · Automation',
    filterGroup: 'vision',
    status: 'Completed',
    featured: false,
    tech: ['Python', 'OpenCV', 'Face Recognition', 'Voice Recognition'],
    features: [
      'Real-time facial detection and student identification',
      'Voice recognition verification layer for multi-factor attendance',
      'Automated attendance logging and student management records',
    ],
    contribution:
      'Developed the OpenCV face recognition pipeline, voice verification integration, and automated attendance logging.',
    github: 'https://github.com/Rudra-Narayan-Sahu',
    live: null,
  },
  {
    id: 8,
    title: 'Multi-Modal Agent',
    shortDesc:
      'Agentic AI assistant built around multimodal document understanding, contextual retrieval, and reasoning.',
    description:
      'An ongoing agentic AI assistant exploring unified reasoning across text and visual/document inputs with contextual retrieval and tool-assisted workflows.',
    category: 'Agentic AI · Multimodal AI',
    filterGroup: 'ai',
    status: 'Ongoing',
    featured: false,
    tech: ['Python', 'Agentic AI', 'Multimodal AI', 'Contextual Retrieval'],
    features: [
      'Multimodal information processing across diverse document inputs',
      'Contextual retrieval integrated into agent reasoning loops',
      'Modular tool-calling architecture for structured synthesis',
    ],
    contribution:
      'Designing the multimodal retrieval pipeline and agent reasoning workflow for cross-format understanding.',
    github: 'https://github.com/Rudra-Narayan-Sahu',
    live: null,
  },
];

export const skillGroups = [
  {
    id: 'core',
    label: 'Core Stack',
    items: [
      { name: 'Java', icon: 'java' },
      { name: 'Python', icon: 'python' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'C', icon: 'c' },
      { name: 'Rust', icon: 'rust' },
      { name: 'React.js', icon: 'react' },
      { name: 'Next.js', icon: 'nextjs' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'FastAPI', icon: 'fastapi' },
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'LangGraph', icon: 'langgraph' },
    ],
  },
  {
    id: 'languages-web',
    label: 'Languages & Web',
    items: [
      { name: 'Java', icon: 'java' },
      { name: 'Python', icon: 'python' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'C', icon: 'c' },
      { name: 'Rust', icon: 'rust' },
      { name: 'React.js', icon: 'react' },
      { name: 'Next.js', icon: 'nextjs' },
      { name: 'Tailwind CSS', icon: 'tailwind' },
      { name: 'Framer Motion', icon: 'framer' },
      { name: 'Express.js', icon: 'express' },
      { name: 'JWT Auth', icon: 'jwt' },
      { name: 'Pydantic', icon: 'pydantic' },
    ],
  },
  {
    id: 'data-backend',
    label: 'Databases & Backend',
    items: [
      { name: 'FastAPI', icon: 'fastapi' },
      { name: 'Node.js', icon: 'nodejs' },
      { name: 'REST APIs', icon: 'api' },
      { name: 'PostgreSQL', icon: 'postgresql' },
      { name: 'MySQL', icon: 'mysql' },
      { name: 'MongoDB', icon: 'mongodb' },
      { name: 'Redis', icon: 'redis' },
      { name: 'Qdrant', icon: 'qdrant' },
      { name: 'ChromaDB', icon: 'chromadb' },
      { name: 'SQLAlchemy', icon: 'sqlalchemy' },
      { name: 'Prisma ORM', icon: 'prisma' },
      { name: 'CRUD & Validation', icon: 'shield' },
    ],
  },
  {
    id: 'ai-agentic',
    label: 'AI / ML & Agentic',
    items: [
      { name: 'Machine Learning', icon: 'ml' },
      { name: 'Deep Learning', icon: 'dl' },
      { name: 'NLP', icon: 'nlp' },
      { name: 'Computer Vision', icon: 'cv' },
      { name: 'CNN & ResNet50', icon: 'cnn' },
      { name: 'YOLO & OpenCV', icon: 'opencv' },
      { name: 'LangChain', icon: 'langchain' },
      { name: 'LangGraph', icon: 'langgraph' },
      { name: 'Agentic RAG', icon: 'rag' },
      { name: 'Groq & Llama', icon: 'llm' },
      { name: 'MCP & Tool Calling', icon: 'mcp' },
      { name: 'Hybrid Search', icon: 'search' },
    ],
  },
  {
    id: 'systems-tools',
    label: 'System Design & Tools',
    items: [
      { name: 'DSA & OOP', icon: 'dsa' },
      { name: 'LLD & HLD', icon: 'architecture' },
      { name: 'Database Design', icon: 'dbdesign' },
      { name: 'Caching & RBAC', icon: 'cache' },
      { name: 'Load Balancing', icon: 'loadbalancer' },
      { name: 'Git', icon: 'git' },
      { name: 'GitHub', icon: 'github' },
      { name: 'VS Code', icon: 'vscode' },
      { name: 'Postman', icon: 'postman' },
      { name: 'Vercel', icon: 'vercel' },
      { name: 'Render', icon: 'render' },
      { name: 'Roboflow', icon: 'roboflow' },
    ],
  },
];

export const dsaProfile = {
  primaryLanguage: 'Java',
  problemsSolved: '300+',
  note: 'Previously reported LeetCode count — actively practicing core patterns and problem solving.',
  topics: [
    'Arrays & Strings',
    'Hashing',
    'Two Pointers',
    'Sliding Window',
    'Binary Search',
    'Linked Lists',
    'Stacks & Queues',
    'Trees & BST',
    'Graphs',
    'Dynamic Programming',
    'Greedy Algorithms',
    'Recursion',
    'Backtracking',
    'Sorting & Searching',
  ],
};

export const leadershipInfo = {
  organization: 'Google Developer Groups on Campus — GIET University',
  role: 'Competitive Programming Lead',
  community: 'Google CodeNation by GDG OC GIETU',
  description:
    'Actively supporting the campus developer community through competitive programming initiatives, curated problem sets, and collaborative peer learning.',
  responsibilities: [
    'Organizing company-specific LeetCode problem sets for campus peers',
    'Encouraging consistent Data Structures & Algorithms practice',
    'Sharing structured coding resources and problem-solving guides',
    'Supporting competitive programming events and community workflows',
  ],
};

export const educationInfo = {
  degree: 'B.Tech — Computer Science and Engineering (AIML)',
  university: 'GIET University, Gunupur, Odisha',
  status: 'Third Year · Sixth Semester',
  historicalMetrics: [
    { label: 'CGPA (Editable)', value: '8.4' },
    { label: 'Intermediate (Editable)', value: '85%' },
    { label: 'School (Editable)', value: '85%' },
  ],
  gatePrep: {
    target: 'GATE 2027 — Computer Science & Data Science',
    subjects: [
      'Machine Learning',
      'Artificial Intelligence',
      'Data Structures & Algorithms',
      'Probability & Statistics',
      'Linear Algebra',
      'DBMS',
    ],
  },
};

export const editorialCards = [
  {
    id: 'youtube',
    tag: 'Content Creation',
    title: 'RudraAICollege on YouTube',
    subtitle: 'Educational channel (~100 subscribers) sharing DSA, Web Dev, AI/ML & System Design.',
    meta: 'youtube.com/@RudraAICollege',
    link: 'https://www.youtube.com/@RudraAICollege',
    accent: '01',
  },
];
