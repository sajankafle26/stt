
import { Course, Product, Blog, ProgramCategory, UpcomingBatch, ServiceItem, TechStackItem, InternshipPosition, VideoCourse, Testimonial, Instructor } from './types';
import { slugify } from '@/utils/slug';
export const COLORS = {
  primary: '#00548B',
  secondary: '#004a61',
  accent: '#f8a899',
  danger: '#ef4444'
};



const DEFAULT_INSTRUCTOR = {
  name: "Sangalo Mentor",
  role: "Senior Engineer",
  image: "https://i.pravatar.cc/150?u=sangalo-mentor",
  bio: "Seasoned practitioner mentoring hands-on, production-grade projects.",
};

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Aayush Shrestha',
    course: 'MERN Stack Mastery',
    quote: 'The practical approach at Sangalo Tech is unmatched. I went from zero coding knowledge to building full-scale apps in 3 months. Highly recommended!',
    image: 'https://i.pravatar.cc/150?u=aayush',
    placement: 'Software Engineer at F1Soft'
  },
  {
    id: 't2',
    name: 'Sushma Thapa',
    course: 'Digital Marketing Mastery',
    quote: 'Learning SEO and Ads from industry pros helped me grow my own business by 300%. The mentors are always available for help.',
    image: 'https://i.pravatar.cc/150?u=sushma',
    placement: 'Digital Strategist at Leapfrog'
  },
  {
    id: 't3',
    name: 'Bibek Gurung',
    course: 'Robotics & IoT Training',
    quote: 'The IoT course was a game-changer. Building real hardware projects and connecting them to the cloud gave me the confidence to start my own startup.',
    image: 'https://i.pravatar.cc/150?u=bibek',
    placement: 'IoT Developer at Robotics Association'
  }
];

export const VIDEO_COURSES: VideoCourse[] = [
  {
    id: 'vc1',
    title: 'Modern React & Next.js Masterclass 2025',
    category: 'Web Development',
    instructor: 'Sanjay Sangalo',
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800',
    previewUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    price: 999,
    originalPrice: 4999,
    lessons: 85,
    totalHours: '12.5',
    rating: 4.9
  },
  {
    id: 'vc2',
    title: 'Advanced UI Design with Figma & Prototyping',
    category: 'Design',
    instructor: 'Anjali Gurung',
    thumbnail: 'https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?auto=format&fit=crop&q=80&w=800',
    previewUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    price: 799,
    originalPrice: 3500,
    lessons: 42,
    totalHours: '8.2',
    rating: 4.8
  },
  {
    id: 'vc3',
    title: 'Digital Marketing Mastery: Zero to Pro',
    category: 'Marketing',
    instructor: 'Ramesh Thapa',
    thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    previewUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
    price: 499,
    originalPrice: 2500,
    lessons: 56,
    totalHours: '15.0',
    rating: 4.7
  }
];

export const INTERNSHIPS: InternshipPosition[] = [
  {
    id: 'i1',
    title: 'Junior Developer (12-Week Grad)',
    duration: '3 Months',
    type: 'On-site',
    description: 'Direct placement for our "Zero to Developer" graduates within Sangalo Software House.',
    stipend: 'Monthly Stipend',
    icon: 'fa-solid fa-rocket'
  },
  {
    id: 'i2',
    title: 'Frontend Developer Intern',
    duration: '3 Months',
    type: 'Hybrid',
    description: 'Work on real-world Next.js & React projects under senior guidance.',
    stipend: 'Performance Based',
    icon: 'fa-solid fa-code'
  },
  {
    id: 'i3',
    title: 'Digital Marketing Intern',
    duration: '2 Months',
    type: 'On-site',
    description: 'Manage SEO & Social media campaigns for our enterprise clients.',
    stipend: 'Monthly Allowance',
    icon: 'fa-solid fa-bullhorn'
  },
  {
    id: 'i4',
    title: 'UI/UX Design Intern',
    duration: '3 Months',
    type: 'Remote',
    description: 'Translate user requirements into beautiful Figma prototypes.',
    stipend: 'Performance Based',
    icon: 'fa-solid fa-bezier-curve'
  }
];

export const TECH_STACK: TechStackItem[] = [
  {
    id: 't1',
    name: 'React 19',
    description: 'Powers our dynamic UI with concurrent rendering and high performance.',
    icon: 'fa-brands fa-react',
    color: 'text-blue-400',
    docs: 'https://react.dev'
  },
  {
    id: 't2',
    name: 'Gemini 3.0',
    description: 'Drives our AI Career Advisor using the latest LLM reasoning capabilities.',
    icon: 'fa-solid fa-wand-magic-sparkles',
    color: 'text-indigo-400',
    docs: 'https://ai.google.dev'
  },
  {
    id: 't3',
    name: 'Tailwind CSS',
    description: 'Ensures a responsive, utility-first design system across all devices.',
    icon: 'fa-solid fa-wind',
    color: 'text-cyan-400',
    docs: 'https://tailwindcss.com'
  },
  {
    id: 't4',
    name: 'MongoDB',
    description: 'Scalable NoSQL database managing our enterprise software products.',
    icon: 'fa-solid fa-database',
    color: 'text-green-500',
    docs: 'https://mongodb.com'
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: 's1',
    title: 'Custom Web Apps',
    description: 'Bespoke enterprise solutions built with MERN & Next.js.',
    icon: 'fa-solid fa-laptop-code'
  },
  {
    id: 's2',
    title: 'Mobile App Dev',
    description: 'Native & Cross-platform apps for iOS and Android.',
    icon: 'fa-solid fa-mobile-screen-button'
  },
  {
    id: 's3',
    title: 'SEO & Marketing',
    description: 'Data-driven strategies to scale your digital presence.',
    icon: 'fa-solid fa-chart-line'
  },
  {
    id: 's4',
    title: 'UI/UX Consulting',
    description: 'User-centric designs that convert visitors into customers.',
    icon: 'fa-solid fa-pen-nib'
  }
];

export const UPCOMING_BATCHES: UpcomingBatch[] = [
  {
    id: 'b1',
    courseId: '4',
    courseTitle: 'MERN Stack',
    startDate: 'April 15, 2025',
    time: '7:00 AM - 9:00 AM',
    status: 'Enrolling',
    seatsLeft: 4
  },
  {
    id: 'b2',
    courseId: '3',
    courseTitle: 'React & Next JS',
    startDate: 'April 18, 2025',
    time: '4:00 PM - 6:00 PM',
    status: 'Enrolling',
    seatsLeft: 7
  },
  {
    id: 'b3',
    courseId: '7',
    courseTitle: 'Job‑Ready Program',
    startDate: 'May 02, 2025',
    time: '11:00 AM - 1:00 PM',
    status: 'Enrolling',
    seatsLeft: 12
  }
];

 


export const COURSES: Course[] = [
  {
    id: "1",
    title: "UI/UX Design Training",
    slug: slugify("UI/UX Design Training"),
    category: "design",
    description:
      "User Research & Personas | Wireframing & Prototyping | Visual Design Principles",
    price: 8000,
    duration: "2 Hours per day",
    image: "ui-ux.png",
    module: "Module I",
    curriculum: [
      {
        id: "ux-basics",
        title: "Understanding User Experience (UX)",
        objectives: [
          "Differentiate UX from UI and Product Design",
          "Explain the UX process and artifacts",
        ],
        keyTopics: [
          "Design thinking & double diamond",
          "Usability heuristics",
          "UX success metrics (SUS, task success)",
        ],
        activities: ["Heuristic review of 1–2 apps"],
        deliverables: ["1-page UX process overview"],
        tools: ["FigJam", "Notion"],
        duration: "1 session (2–3h)",
      },
      {
        id: "research-personas",
        title: "Research & User Personas",
        objectives: [
          "Plan and conduct lightweight research",
          "Create evidence-based personas",
        ],
        keyTopics: [
          "Interview planning, screeners, consent",
          "Affinity mapping",
          "Personas vs JTBD",
        ],
        activities: ["Mock interview & affinity mapping"],
        deliverables: ["Research plan", "2–3 personas"],
        tools: ["Google Forms", "FigJam"],
        duration: "2 sessions (4–6h)",
        prerequisites: ["ux-basics"],
      },
      {
        id: "information-architecture",
        title: "Information Architecture",
        objectives: [
          "Structure content and validate navigation",
          "Create sitemaps and labeling systems",
        ],
        keyTopics: ["Card sorting", "Sitemaps", "Tree testing"],
        activities: ["Mini open card sort", "Draft sitemap"],
        deliverables: ["Sitemap v1", "IA rationale"],
        tools: ["Optimal Workshop/UXtweak", "FigJam"],
        duration: "1–2 sessions",
        prerequisites: ["research-personas"],
      },
      {
        id: "figma-advanced",
        title: "Figma Advanced Techniques",
        objectives: [
          "Build components & variants with Auto Layout",
          "Use variables and interactive components",
        ],
        keyTopics: [
          "Design tokens (color, spacing, type)",
          "Component properties",
          "File organization",
        ],
        activities: ["Create a mini design system"],
        deliverables: ["Component library v1", "Usage doc page"],
        tools: ["Figma"],
        duration: "2 sessions",
        prerequisites: ["information-architecture"],
      },
      {
        id: "high-fidelity-prototyping",
        title: "High Fidelity Prototyping",
        objectives: [
          "Translate wireframes into visual design",
          "Build realistic interactive prototypes",
        ],
        keyTopics: [
          "Type scale, spacing system",
          "Accessible color & states",
          "Motion & transitions",
        ],
        activities: ["Build 2–3 core task flows"],
        deliverables: ["Clickable prototype", "Handoff spec page"],
        tools: ["Figma", "Dev Mode/Zeplin"],
        duration: "2 sessions",
        prerequisites: ["figma-advanced"],
      },
      {
        id: "usability-testing",
        title: "Usability Testing",
        objectives: [
          "Plan and run moderated tests",
          "Prioritize findings by severity",
        ],
        keyTopics: [
          "Test scripts & tasks",
          "Observation frameworks",
          "Severity ratings & reporting",
        ],
        activities: ["Run 2–3 short sessions", "Debrief & prioritize"],
        deliverables: ["Usability test report", "Updated prototype"],
        tools: ["Zoom/Lookback", "Sheets/Notion"],
        duration: "2 sessions",
        prerequisites: ["high-fidelity-prototyping"],
      },
    ],
    prerequisites: ["Basic computer knowledge", "Creative mindset"],
    instructor: {
      name: "Anjali Gurung",
      title: "Lead UI/UX Designer",
      avatar: "https://i.pravatar.cc/150?u=anjali",
      bio: "Anjali has designed products for international clients and excels at teaching user‑centric design principles.",
    },
  },
  {
    id: "2",
    title: "Web Design Training",
    slug: slugify("Web Design Training"),
    category: "frontend",
    description:
      "HTML5, CSS3, JavaScript, jQuery, Sass/SCSS, Tailwind CSS, Bootstrap",
    price: 8000,
    duration: "2 Hours per day",
    image: "web-design-training.png",
    module: "Module II",
    curriculum: [
      {
        id: "html5-semantics",
        title: "HTML5 Semantic Structure",
        objectives: ["Write accessible, semantic markup"],
        keyTopics: ["Landmarks", "Forms", "ARIA basics"],
        deliverables: ["Semantic home page"],
        tools: ["VS Code", "ESLint", "Prettier"],
      },
      {
        id: "modern-css",
        title: "Modern CSS (Grid & Flexbox)",
        objectives: ["Layout complex pages with Grid/Flexbox"],
        keyTopics: ["Responsive units", "Fluid typography", "Layout patterns"],
        activities: ["Rebuild a landing page layout"],
        tools: ["Chrome DevTools"],
      },
      {
        id: "responsive-tailwind",
        title: "Responsive Design with Tailwind CSS",
        objectives: ["Build fast UI with utility-first CSS"],
        keyTopics: ["Breakpoints", "Design tokens", "Dark mode"],
        deliverables: ["Responsive multi-section page"],
        tools: ["Tailwind CSS"],
      },
      {
        id: "js-fundamentals",
        title: "JavaScript Fundamentals",
        objectives: ["Manipulate DOM and handle events"],
        keyTopics: ["ES6 basics", "Fetch API", "Modules"],
        deliverables: ["Interactive form & gallery"],
        tools: ["Vanilla JS"],
      },
      {
        id: "git-github",
        title: "GitHub & Version Control",
        objectives: ["Track changes and collaborate via Git"],
        keyTopics: ["Branching", "PRs", "Conflict resolution"],
        deliverables: ["Repo with PR history"],
        tools: ["Git", "GitHub"],
      },
    ],
    prerequisites: ["Basic computer knowledge"],
    instructor: DEFAULT_INSTRUCTOR,
  },
  {
    id: "3",
    title: "React & Next.js Training",
    slug: slugify("React & Next.js Training"),
    category: "js",
    description:
      "Advanced JS Concepts | Version Control with Git/GitHub | React Basics",
    price: 8000,
    duration: "2 Hours per day",
    image: "react-next.webp",
    module: "Module III",
    curriculum: [
      {
        id: "es6-mastery",
        title: "ES6+ JavaScript Mastery",
        objectives: ["Use modern JS features effectively"],
        keyTopics: ["Modules", "Async/Await", "Array/Object patterns"],
        deliverables: ["Utility functions mini-library"],
      },
      {
        id: "react-hooks-state",
        title: "React Hooks & State",
        objectives: ["Manage component and derived state"],
        keyTopics: ["useState", "useEffect", "custom hooks", "forms"],
        deliverables: ["Feature-complete Todo app"],
        tools: ["React", "Vite"],
      },
      {
        id: "state-management",
        title: "Context & Redux Toolkit",
        objectives: ["Scale state management cleanly"],
        keyTopics: ["Context selectors", "RTK slices", "RTK Query"],
        deliverables: ["Global state for auth/cart"],
      },
      {
        id: "nextjs-app-router",
        title: "Next.js App Router & SSR",
        objectives: ["Build SSR/SSG routes with data fetching"],
        keyTopics: ["Server components", "Caching", "Metadata", "Dynamic routes"],
        deliverables: ["Blog with server rendering & API routes"],
        tools: ["Next.js"],
      },
      {
        id: "api-integration",
        title: "API Integration",
        objectives: ["Integrate REST/GraphQL APIs"],
        keyTopics: ["HTTP clients", "Error handling", "SWR/RTK Query"],
        deliverables: ["Data-driven dashboard"],
      },
      {
        id: "deploy",
        title: "Deploying to Vercel/Netlify",
        objectives: ["Deploy with environment configs & previews"],
        keyTopics: ["CI basics", "Env vars", "Image optimization"],
        deliverables: ["Production deployment"],
        tools: ["Vercel", "Netlify"],
      },
    ],
    prerequisites: ["HTML/CSS Basics", "Basic JavaScript knowledge"],
    instructor: DEFAULT_INSTRUCTOR,
  },
  {
    id: "4",
    title: "MERN Stack Training",
    slug: slugify("MERN Stack Training"),
    category: "js",
    description: "MongoDB, Express, React & Node (MERN Stack)",
    price: 16000,
    duration: "2 Hours per day",
    image: "mern.jpg",
    module: "Module IV",
    curriculum: [
      {
        id: "node-express-arch",
        title: "Node.js & Express Architecture",
        objectives: ["Build REST APIs with clean structure"],
        keyTopics: ["Routing", "Middleware", "Error handling"],
        deliverables: ["CRUD API with validation"],
        tools: ["Express", "Zod/Joi"],
      },
      {
        id: "mongodb-mongoose",
        title: "MongoDB & Mongoose",
        objectives: ["Model data with Mongoose schemas"],
        keyTopics: ["Indexes", "Aggregation", "Transactions"],
        deliverables: ["Data layer for products/users"],
        tools: ["MongoDB", "Mongoose"],
      },
      {
        id: "jwt-auth",
        title: "JWT Auth",
        objectives: ["Secure APIs with JWT"],
        keyTopics: ["Access/Refresh tokens", "RBAC", "Cookies vs headers"],
        deliverables: ["Auth endpoints with guards"],
      },
      {
        id: "socketio-realtime",
        title: "Socket.io Realtime",
        objectives: ["Implement realtime features"],
        keyTopics: ["Rooms", "Broadcast", "Scaling"],
        deliverables: ["Chat/notifications module"],
      },
      {
        id: "media-cloudinary",
        title: "Media with Cloudinary",
        objectives: ["Upload and transform media"],
        keyTopics: ["Signed uploads", "Transforms", "CDN"],
        deliverables: ["Media pipeline integration"],
        tools: ["Cloudinary"],
      },
      {
        id: "deployment-aws-do",
        title: "Deployment (AWS/DO)",
        objectives: ["Deploy & monitor MERN apps"],
        keyTopics: ["PM2", "NGINX", "Docker basics"],
        deliverables: ["Live deployment with logs"],
      },
    ],
    prerequisites: ["Advanced JavaScript", "React Basics"],
    instructor: DEFAULT_INSTRUCTOR,
  },
  {
    id: "5",
    title: "Laravel Development",
    slug: slugify("Full-Stack Laravel Development"),
    category: "backend",
    description: "Laravel Framework – Build robust PHP applications.",
    price: 9500,
    duration: "2 Hours per day",
    image: "Laravel-development.webp",
    module: "2.5 Months",
    curriculum: [
      {
        id: "php-oop",
        title: "Advanced PHP & OOP",
        objectives: ["Apply SOLID principles in PHP"],
        keyTopics: ["Interfaces", "Traits", "Namespaces", "Composer"],
        deliverables: ["OOP utilities mini-pack"],
      },
      {
        id: "laravel-mvc",
        title: "Laravel MVC",
        objectives: ["Structure apps with controllers & services"],
        keyTopics: ["Routing", "Blade", "Service container"],
        deliverables: ["Feature: posts & comments"],
      },
      {
        id: "eloquent-migrations",
        title: "Eloquent & Migrations",
        objectives: ["Model relationships & migrations"],
        keyTopics: ["One-to-many", "Many-to-many", "Scopes"],
        deliverables: ["Schema & seeders"],
      },
      {
        id: "auth-breeze-jetstream",
        title: "Auth (Breeze/Jetstream)",
        objectives: ["Implement authentication & sessions"],
        keyTopics: ["Guards", "Policies", "Password reset"],
        deliverables: ["Auth-enabled app"],
      },
      {
        id: "apis-passport-sanctum",
        title: "APIs (Passport/Sanctum)",
        objectives: ["Secure API endpoints"],
        keyTopics: ["Token issuance", "Rate limiting"],
        deliverables: ["REST API with tokens"],
      },
      {
        id: "testing-pest",
        title: "Pest Testing",
        objectives: ["Write expressive tests"],
        keyTopics: ["Feature tests", "HTTP tests", "Factories"],
        deliverables: ["Green test suite"],
      },
    ],
    prerequisites: ["Basic PHP", "SQL knowledge"],
    instructor: {
      name: "Ramesh Thapa",
      title: "Senior Backend Developer",
      avatar: "https://i.pravatar.cc/150?u=ramesh",
      bio: "Ramesh is a veteran in the PHP ecosystem with 10+ years of building large‑scale ERPs.",
    },
  },
  {
    id: "6",
    title: "WordPress Development",
    slug: slugify("WordPress Development"),
    category: "wp",
    description: "Create dynamic WordPress sites with custom themes.",
    price: 5000,
    duration: "2 Hours per day",
    image: "wordpress.jpg",
    module: "2 Months",
    curriculum: [
      {
        id: "custom-themes",
        title: "Custom Themes",
        objectives: ["Build themes from scratch"],
        keyTopics: ["Template hierarchy", "Functions.php", "Hooks"],
        deliverables: ["Custom theme v1"],
      },
      {
        id: "acf",
        title: "Advanced Custom Fields (ACF)",
        objectives: ["Model structured content"],
        keyTopics: ["Field groups", "Blocks", "Flexible content"],
        deliverables: ["ACF-driven sections"],
      },
      {
        id: "woocommerce",
        title: "WooCommerce",
        objectives: ["Launch simple stores"],
        keyTopics: ["Products", "Checkout", "Payments", "Hooks"],
        deliverables: ["Working store prototype"],
      },
      {
        id: "security-performance",
        title: "Security & Performance",
        objectives: ["Harden and optimize WordPress"],
        keyTopics: ["Backups", "WAF", "Caching", "Image optimization"],
        deliverables: ["Security checklist & cache config"],
      },
      {
        id: "plugins-seo",
        title: "Plugin Basics & SEO Setup",
        objectives: ["Extend with plugins and SEO"],
        keyTopics: ["Yoast/RankMath", "Sitemaps", "Schema"],
        deliverables: ["SEO‑ready site"],
      },
      {
        id: "migration",
        title: "Migration & Staging",
        objectives: ["Migrate safely between environments"],
        keyTopics: ["All‑in‑One WP Migration", "Staging", "Search‑Replace"],
        deliverables: ["Staged deployment"],
      },
    ],
    prerequisites: ["HTML/CSS Basics"],
    instructor: {
      name: "Suman Giri",
      title: "CMS Expert",
      avatar: "https://i.pravatar.cc/150?u=suman",
      bio: "Suman has built 200+ commercial WordPress sites.",
    },
  },
  {
    id: "7",
    title: "Digital Marketing Mastery",
    slug: slugify("Digital Marketing Mastery"),
    category: "dm",
    description: "Master SEO, Ads, and Social Media Marketing.",
    price: 8000,
    duration: "2 Hours per day",
    image: "Digital_marketing_mastery.jpg",
    module: "2 Months",
    curriculum: [
      {
        id: "seo",
        title: "On/Off‑Page SEO",
        objectives: ["Improve rankings with ethical SEO"],
        keyTopics: ["Keyword research", "On‑page", "Link building"],
        deliverables: ["Optimized landing page"],
        tools: ["GSC", "Ahrefs/Semrush"],
      },
      {
        id: "google-ads",
        title: "Google Ads",
        objectives: ["Create and optimize PPC campaigns"],
        keyTopics: ["Search", "Performance Max", "Bidding"],
        deliverables: ["Live search campaign (test budget)"],
      },
      {
        id: "meta-ads",
        title: "Meta Ads",
        objectives: ["Run effective social ads"],
        keyTopics: ["Audiences", "Creatives", "Attribution"],
        deliverables: ["Creative variants & ad set"],
      },
      {
        id: "content-strategy",
        title: "Content Strategy",
        objectives: ["Build high‑intent content funnels"],
        keyTopics: ["Calendars", "Angles", "Repurposing"],
        deliverables: ["30‑day content plan"],
      },
      {
        id: "ga4-gtm",
        title: "GA4 & Tag Manager",
        objectives: ["Track events and conversions"],
        keyTopics: ["Events", "Custom dimensions", "Attribution"],
        deliverables: ["GA4 dashboard with key events"],
      },
      {
        id: "freelance-playbook",
        title: "Freelance Playbook",
        objectives: ["Acquire clients and price projects"],
        keyTopics: ["Positioning", "Outreach", "Proposals"],
        deliverables: ["Portfolio case study & proposal template"],
      },
    ],
    prerequisites: ["Basic social media usage"],
    instructor: {
      name: "Pooja Sharma",
      title: "Digital Strategist",
      avatar: "https://i.pravatar.cc/150?u=pooja",
      bio: "Managed ad budgets over $1M; specialist in performance marketing.",
    },
  },
  {
    id: "8",
    title: "Basic Arduino & Robotics",
    slug: slugify("Basic Arduino & Robotics"),
    category: "robotics",
    description: "Circuitry, sensors, and C++ programming for robots.",
    price: 18500,
    duration: "1.5 Hours per day",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800",
    module: "8 Weeks",
    curriculum: [
      {
        id: "embedded-c",
        title: "Embedded C",
        objectives: ["Write C for microcontrollers"],
        keyTopics: ["GPIO", "Timers", "Interrupts"],
        deliverables: ["LED & sensor demos"],
        tools: ["Arduino IDE"],
      },
      {
        id: "microcontrollers",
        title: "Microcontrollers",
        objectives: ["Understand MCU architecture"],
        keyTopics: ["MCU basics", "Power", "Peripherals"],
        deliverables: ["Pin mapping exercise"],
      },
      {
        id: "i2c-spi",
        title: "I2C/SPI",
        objectives: ["Communicate with common buses"],
        keyTopics: ["Protocols", "Addressing", "Timing"],
        deliverables: ["Read sensor via I2C & SPI"],
      },
      {
        id: "kinematics",
        title: "Kinematics",
        objectives: ["Model simple robot motion"],
        keyTopics: ["Wheel kinematics", "PID basics"],
        deliverables: ["PID line follower logic"],
      },
      {
        id: "autonomous-nav",
        title: "Autonomous Navigation",
        objectives: ["Implement basic obstacle avoidance"],
        keyTopics: ["Ultrasonic/IR sensors", "State machines"],
        deliverables: ["Autonomous nav routine"],
      },
    ],
    prerequisites: ["Basic math skills"],
    instructor: {
      name: "Dr. Bibek Gurung",
      title: "Robotics Researcher",
      avatar: "https://i.pravatar.cc/150?u=bibekdr",
      bio: "PhD in Mechatronics; passionate about the next generation of engineers.",
    },
  },
  {
    id: "9",
    title: "IoT with ESP32 & Cloud",
    slug: slugify("IoT with ESP32 & Cloud"),
    category: "robotics",
    description: "Connect hardware to the web: MQTT/HTTP + Cloud dashboards.",
    price: 18500,
    duration: "2 Hours per day",
    image:
      "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?auto=format&fit=crop&q=80&w=800",
    module: "2.5 Months",
    curriculum: [
      {
        id: "esp32-power",
        title: "ESP32 Power Modes",
        objectives: ["Optimize battery life"],
        keyTopics: ["Deep sleep", "Wake sources", "Power profiles"],
        deliverables: ["Low‑power sensor node"],
      },
      {
        id: "mqtt-http",
        title: "MQTT & HTTP",
        objectives: ["Publish/subscribe telemetry"],
        keyTopics: ["QoS", "Retain", "TLS basics"],
        deliverables: ["Telemetry + control loop"],
      },
      {
        id: "aws-iot-core",
        title: "AWS IoT Core",
        objectives: ["Secure device connectivity"],
        keyTopics: ["Certificates", "Policies", "Rules Engine"],
        deliverables: ["Ingest & route messages"],
      },
      {
        id: "node-red",
        title: "Node‑RED Dashboards",
        objectives: ["Create dashboards quickly"],
        keyTopics: ["Flows", "UI nodes", "Persistence"],
        deliverables: ["Real‑time dashboard"],
      },
      {
        id: "ota-alexa",
        title: "OTA Updates & Smart Home (Alexa)",
        objectives: ["Push firmware updates & voice control"],
        keyTopics: ["OTA pipeline", "Alexa skills basics"],
        deliverables: ["OTA‑enabled device & Alexa demo"],
      },
    ],
    prerequisites: ["Basic Arduino knowledge"],
    instructor: {
      name: "Dr. Bibek Gurung",
      title: "Robotics Researcher",
      avatar: "https://i.pravatar.cc/150?u=bibekdr",
      bio: "PhD in Mechatronics; passionate about the next generation of engineers.",
    },
  },
];


export const PRODUCTS: Product[] = [
  {
    id: 'school',
    title: 'School Management System',
    description: 'A complete School ERP with student enrollment, attendance, exams, fees management, parent portal, and more – accessible on both web and mobile.',
    image: 'https://picsum.photos/seed/school/600/400',
    link: 'https://sms-lake-three.vercel.app/'
  },
  {
    id: 'news',
    title: 'News Portal with Mobile App',
    description: 'Launch your own news portal with a fully integrated mobile app. Manage categories, publish articles, push notifications, and monetize easily.',
    image: 'https://picsum.photos/seed/news/600/400',
    link: 'https://newsportal-brown.vercel.app/'
  },
  {
    id: 'clinic',
    title: 'Clinic Management System',
    description: `A modern clinic and hospital ERP with appointment booking, patient records, billing, prescriptions, and inventory management – all in one. Demo Link <a href="https://cqms.vercel.app/" target="_blank" class="text-blue-600 underline">here</a>.`,
    image: 'https://picsum.photos/seed/clinic/600/400',
    link: 'https://cqms.vercel.app/'
  }
];

 
export const BLOGS = [
 
  {
    id: "mern-observability",
    title: "Observability for MERN: Logs, Metrics, and Traces that Matter",
    image:
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1600&auto=format&fit=crop",
    date: "Nov 30, 2025",
    excerpt:
      "Going beyond console logs—discover how Node.js apps benefit from structured logging, OpenTelemetry traces, MongoDB performance insights, and user-centric Real User Monitoring (RUM).",
  },
  {
    id: "a11y-inclusive-ux",
    title: "Inclusive Web Design: Practical A11y Wins for Real Users",
    image:
      "https://images.unsplash.com/photo-1498050108023-3f4f38b88c1f?q=80&w=1600&auto=format&fit=crop",
    date: "Oct 18, 2025",
    excerpt:
      "Color contrast, focus states, and semantic landmarks aren’t optional. Here’s a practical checklist that improves accessibility scores and, more importantly, real human experience.",
  },
  {
    id: "mern-data-layer",
    title: "Choosing a Data Layer on MERN: REST, GraphQL, or tRPC?",
    image:
      "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?q=80&w=1600&auto=format&fit=crop",
    date: "Sep 05, 2025",
    excerpt:
      "The right API layer depends on your product shape. Compare REST simplicity, GraphQL flexibility, and end-to-end type safety with tRPC for fast-moving teams and large codebases.",
  },
];
