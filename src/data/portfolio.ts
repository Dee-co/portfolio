// Single source of truth for the whole site. Edit content here only.

export type StoreLink = {
  label: string;
  url: string;
  kind: "playstore" | "appstore" | "web";
};

export const profile = {
  name: "Deepak Malakar",
  firstName: "Deepak",
  initials: "DM",
  title: "Software Developer",
  subtitle: "React Native · TypeScript · React.js · Real-time Systems",
  company: "Delibo",
  location: "Chennai, Tamil Nadu, India",
  email: "dmalakar03@gmail.com",
  phone: "+91-9399909989",
  github: "https://github.com/Dee-co",
  linkedin: "https://linkedin.com/in/deepak-malakar-6b5110219",
  siteUrl: "https://deepakmalakar.vercel.app",
  resumeUrl: "/Deepak_Malakar_Resume.pdf",
  summary:
    "React Native developer with 4+ years of experience building cross-platform mobile and web applications with React Native, React.js, and Vue.js. Shipped Android and iOS apps to Google Play Store and Apple App Store with push notification workflows, WebSocket (Socket.io) and MQTT real-time systems, Electron thermal printing agents, and Razorpay UPI payments.",
  intro:
    "Over four years I have shipped production mobile apps, WhatsApp-driven commerce portals, and device-connected systems—focused on type-safe flows, resilient real-time connections, and clean execution.",
  storeLinks: [
    {
      name: "Delibo",
      platform: "Apple App Store",
      url: "https://apps.apple.com/in/app/delibo/id6756701737",
      kind: "appstore" as const,
    },
    {
      name: "Wize Underbelly",
      platform: "Google Play Store",
      url: "https://play.google.com/store/apps/details?id=com.pradeeptech.underbelly&hl=en_IN",
      kind: "playstore" as const,
    },
  ],
};

export const stats = [
  { value: "4+", label: "Years of experience" },
  { value: "3", label: "Core products shipped at Delibo" },
  { value: "2", label: "Live apps on App & Play Store" },
  { value: "30%", label: "Page load time reduced" },
];

export const whatIDo = [
  {
    title: "Cross-Platform Mobile",
    text: "Native Android and iOS apps in React Native with Redux Toolkit, published to Google Play Store and Apple App Store with push notification workflows.",
    icon: "Smartphone",
  },
  {
    title: "Real-Time & Device Sync",
    text: "Socket.io with reconnection handling, MQTT device synchronization for smart lockers, and an Electron desktop agent for automated thermal KOT printing.",
    icon: "Zap",
  },
  {
    title: "Payments & Checkout",
    text: "Razorpay integration via REST APIs with UPI intent redirection (GPay, PhonePe), automated verification, and WebSocket + polling status fallback.",
    icon: "CreditCard",
  },
  {
    title: "Web Platforms & DevOps",
    text: "Micro-frontend React.js and Vue.js 3 apps, GraphQL via Apollo Client, Quasar PWAs, Docker containers, and GitHub Actions CI/CD on AWS Amplify.",
    icon: "Layers",
  },
];

export const techMarquee = [
  "React Native",
  "TypeScript",
  "Redux Toolkit",
  "React.js",
  "Vue.js 3",
  "Socket.io",
  "MQTT",
  "GraphQL",
  "Apollo Client",
  "Razorpay",
  "Electron",
  "Firebase",
  "Node.js",
  "MongoDB",
  "Docker",
  "GitHub Actions",
  "AWS Amplify",
  "Tailwind CSS",
  "Quasar",
  "PWA",
];

export type SkillGroup = { title: string; items: string[] };

export const skillGroups: SkillGroup[] = [
  {
    title: "Mobile",
    items: [
      "React Native",
      "Android Development",
      "iOS Development",
      "React Navigation",
      "Cross-Platform Development",
    ],
  },
  {
    title: "Languages",
    items: ["TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3"],
  },
  {
    title: "Frameworks & Libraries",
    items: ["React.js", "Vue.js 2/3", "Electron", "Quasar Framework", "Tailwind CSS"],
  },
  {
    title: "State Management",
    items: ["Redux Toolkit", "Zustand", "Context API", "Vuex", "Pinia"],
  },
  {
    title: "Real-time & APIs",
    items: [
      "WebSocket (Socket.io)",
      "MQTT",
      "REST APIs",
      "GraphQL (Apollo Client)",
      "Axios",
      "Polling",
      "Bluetooth Integration",
    ],
  },
  {
    title: "Payments",
    items: ["Razorpay Payment Gateway", "UPI Intent Redirection (GPay, PhonePe)"],
  },
  {
    title: "Backend & Data",
    items: ["Node.js", "MongoDB", "DynamoDB", "Firebase", "AWS Amplify"],
  },
  {
    title: "DevOps & Architecture",
    items: ["Micro-Frontend Architecture", "Docker", "CI/CD (GitHub Actions)"],
  },
  {
    title: "Other",
    items: ["Progressive Web Apps (PWA)", "Responsive Design", "Git", "GitHub", "Agile/Scrum"],
  },
];

export type Experience = {
  role: string;
  company: string;
  location?: string;
  period: string;
  current?: boolean;
  bullets: string[];
};

export const experience: Experience[] = [
  {
    role: "Software Developer",
    company: "Delibo, Unit of Pradeep Technology Products Pvt Ltd",
    location: "Chennai",
    period: "Feb 2024 - Present",
    current: true,
    bullets: [
      "Built and shipped 3 core products (a smart locker booking platform, a User Portal, and an HMI application) as native Android and iOS apps in React Native, published to Google Play Store and Apple App Store with real-time push notification workflows, and as responsive web apps in Vue.js 3.",
      "Developed the Wize Underbelly e-commerce mobile app in React Native with Redux Toolkit, including a cart flow that passes seller ID and seller service ID dynamically from seller details, refreshes the server-calculated order total after every quantity change, and shows a loading state on the Place Order button during the update.",
      "Developed the order booking flow of the User Portal in TypeScript, defining typed models for order and booking data to keep the flow type-safe.",
      "Implemented real-time order handling in the seller admin of a SaaS e-commerce platform using Socket.io, with connection management and automatic reconnection so new-order events are not missed.",
      "Built an Electron-based desktop KOT agent that listens for new-order events and automatically prints KOT and bills on thermal printers, with a manual print option also available to sellers.",
      "Enabled location-based reservations and real-time status monitoring for the smart locker booking platform using MQTT for device synchronization.",
      "Integrated Razorpay Payment Gateway via REST APIs, including UPI intent-based redirection to GPay and PhonePe apps, with automated verification and payment status updates.",
      "Implemented real-time payment status tracking using Socket.io (WebSocket), with a polling mechanism as a fallback for reliable status updates.",
      "Built a SaaS e-commerce platform in React.js integrated with the Meta WhatsApp Business chatbot, enabling product listing, booking, and end-to-end e-commerce flow directly through chat.",
      "Adopted a micro-frontend architecture for the SaaS e-commerce platform and consumed GraphQL APIs via Apollo Client for product and order data; containerized the frontend with Docker.",
      "Implemented Progressive Web App (PWA) support in Quasar Framework, enabling offline access and cross-platform reach for the web portals.",
      "Set up CI/CD pipelines using GitHub Actions and deployed web applications on AWS Amplify.",
    ],
  },
  {
    role: "Frontend Developer",
    company: "Zithara Technology Private Limited",
    period: "Aug 2023 - Nov 2023",
    bullets: [
      "Built reusable UI components in React.js and Vue.js, improving maintainability and scalability across web applications.",
      "Converted wireframes and business requirements into responsive, mobile-friendly interfaces, collaborating with UI/UX designers.",
      "Integrated REST APIs and built client-side functionality, improving user engagement and application performance.",
      "Reduced page load time by 30% through web application performance optimization.",
      "Participated in Agile development processes, including sprint planning, code reviews, testing, and deployment.",
    ],
  },
  {
    role: "Software Developer Trainee",
    company: "Serial Experiments Emerging Technologies Pvt. Ltd.",
    location: "Hyderabad",
    period: "Mar 2022 - Aug 2023",
    bullets: [
      "Built and maintained web application features using JavaScript, Vue.js, and React.js.",
      "Collaborated with senior developers to design, develop, test, and deploy software solutions.",
      "Improved application usability and user engagement by 20% by implementing new features and bug fixes.",
      "Improved system performance by 15% through performance and code quality optimization.",
      "Participated in Agile/Scrum ceremonies, including sprint planning, daily stand-ups, and retrospectives.",
      "Gained hands-on experience in the software development lifecycle, debugging, Git version control, and code review.",
    ],
  },
];

export const education = {
  degree: "B.Tech / B.E., Mechanical Engineering",
  school: "Chhattisgarh Swami Vivekanand Technical University, Bhilai",
  score: "73%",
};

export const interests = [
  { label: "Playing games", icon: "Gamepad2" },
  { label: "Writing tech blogs", icon: "PenLine" },
  { label: "Traveling and exploring new places", icon: "Globe" },
];

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  tags: string[];
  category: "work" | "personal";
  featured?: boolean;
  icon: string;
  highlights?: string[];
  links?: StoreLink[];
};

export const projects: Project[] = [
  {
    slug: "underbelly",
    title: "Wize Underbelly",
    tagline: "E-commerce mobile app with dynamic cart & slot ordering",
    description:
      "Developed in React Native with Redux Toolkit. Features a dynamic cart flow passing seller and service IDs, server-calculated order total refreshes on quantity updates, and counter/time-slot ordering.",
    tags: ["React Native", "Redux Toolkit", "Google Play", "Slot Booking"],
    category: "work",
    featured: true,
    icon: "CalendarClock",
    highlights: [
      "Dynamic seller & service ID cart flow",
      "Live server-calculated order total refresh",
      "Published on Google Play Store",
    ],
    links: [
      {
        label: "Google Play",
        url: "https://play.google.com/store/apps/details?id=com.pradeeptech.underbelly&hl=en_IN",
        kind: "playstore",
      },
    ],
  },
  {
    slug: "smart-locker",
    title: "Delibo — Smart Locker Booking",
    tagline: "Location-based locker reservations with live MQTT sync",
    description:
      "Native Android and iOS apps in React Native plus a responsive Vue.js 3 web app. Uses MQTT for real-time locker device synchronization and push notification workflows.",
    tags: ["React Native", "Vue.js 3", "MQTT", "App Store", "Quasar PWA"],
    category: "work",
    featured: true,
    icon: "Lock",
    highlights: [
      "Published on Apple App Store & Play Store",
      "Real-time MQTT device synchronization",
      "Push notification booking workflows",
    ],
    links: [
      {
        label: "App Store",
        url: "https://apps.apple.com/in/app/delibo/id6756701737",
        kind: "appstore",
      },
    ],
  },
  {
    slug: "wize",
    title: "Wize Commerce Platform",
    tagline: "WhatsApp-automated SaaS e-commerce solution",
    description:
      "A Meta WhatsApp Business chatbot lists products and opens browser details for booking. Delivered as three connected React.js portals with micro-frontends, GraphQL, and Socket.io.",
    tags: ["React.js", "WhatsApp Business", "Micro-frontend", "GraphQL", "Socket.io", "Docker"],
    category: "work",
    featured: true,
    icon: "MessageCircle",
    highlights: ["User browser portal", "Seller admin portal", "Super admin portal"],
  },
  {
    slug: "kot-agent",
    title: "KOT Desktop Agent",
    tagline: "Automated thermal KOT & bill printing",
    description:
      "An Electron desktop agent that listens for Socket.io new-order events and automatically prints KOT and bills on thermal printers, with a manual print option for sellers.",
    tags: ["Electron", "Socket.io", "Thermal Printing"],
    category: "work",
    icon: "Printer",
  },
  {
    slug: "payments",
    title: "Real-time Payments",
    tagline: "Razorpay with UPI intent & WebSocket fallback",
    description:
      "UPI intent redirection to GPay and PhonePe, automated verification via REST APIs, and live payment status tracking over Socket.io with a polling fallback.",
    tags: ["Razorpay", "UPI Intent", "Socket.io", "REST APIs"],
    category: "work",
    icon: "CreditCard",
  },
  {
    slug: "socal",
    title: "Social Media Application",
    tagline: "Cross-platform social app with real-time interactions",
    description:
      "Built in React Native for Android and iOS with authentication, profile management, post creation, likes, comments, and Firebase push notifications.",
    tags: ["React Native", "Redux Toolkit", "Firebase", "Node.js", "MongoDB", "REST APIs"],
    category: "personal",
    icon: "Users",
  },
  {
    slug: "bhuyia",
    title: "Bhuyia",
    tagline: "Real estate discovery and property management",
    description:
      "A modern real estate web platform for property discovery and management, built with an intuitive interface and efficient data handling.",
    tags: ["Vue.js", "Vuetify", "Vuex", "Tailwind CSS", "Node.js"],
    category: "personal",
    icon: "Building2",
  },
  {
    slug: "dinetime",
    title: "DineTime",
    tagline: "Restaurant table booking",
    description:
      "Reserve dining slots at hotels and restaurants with real-time slot availability and instant booking confirmation.",
    tags: ["React Native", "Redux", "Firebase", "Tailwind CSS"],
    category: "personal",
    icon: "UtensilsCrossed",
  },
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/resume", label: "Resume" },
];
