export const siteUrl = "https://iqbaldarmawan.netlify.app";

export const profile = {
  name: "Iqbal Darmawan",
  roles: ["Fullstack Developer", "OutSystems Developer", "Designer", "Digital Creative"].map((r) =>
    r.replace(/ /g, "\u00A0")
  ),
  tagline:
    "Application developer at Bank Jatim building banking apps with OutSystems — and a fullstack developer crafting digital solutions beyond.",
  resume:
    "https://drive.google.com/file/d/1QKS6YJH70dFSs9ol9F4hkYHie4mKfdCO/view?usp=sharing",
  email: "",
  stats: [
    { value: 4, label: "Years of Experience" },
    { value: 20, label: "Projects Completed" },
    { value: 5, label: "Companies & Teams" },
  ],
  quote:
    "I believe that every big idea starts from a small dream that continues to grow.",
  about:
    "I have always been fascinated by the world of computers and technology. Although I did not have an IT background in high school, the desire to create software that is useful for society never faded. I went on to study Information Technology, explored software development, and honed my skills through many real projects — including IT solutions for a national bank covering residence management and bill payment systems. That journey led me to co-found Texio.id, and today I work at Bank Jatim, developing banking applications with the OutSystems low-code platform.",
};

export const socials = [
  { name: "LinkedIn", href: "https://www.linkedin.com/in/iqbal-darmawan/", icon: "/logo-linkedin.png" },
  { name: "Instagram", href: "https://www.instagram.com/iqbaldarmawan27/", icon: "/logo-instagram.png" },
  { name: "GitHub", href: "https://github.com/iqbal-darmawan", icon: "/logo-github.png" },
  { name: "TikTok", href: "https://www.tiktok.com/@iqbal_it", icon: "/logo-tiktok.svg" },
];

export type TimelineItem = {
  title: string;
  org: string;
  period: string;
  current?: boolean;
  points?: string[];
};

export const experience: TimelineItem[] = [
  {
    title: "IT Application Management & Partnership",
    org: "Bank Jatim",
    period: "July 2025 — Present",
    current: true,
    points: [
      "Developing and maintaining internal banking applications using OutSystems (low-code).",
      "Building end-to-end features — data model, server/client logic, integrations, and UI.",
    ],
  },
  {
    title: "Fullstack Developer",
    org: "PT. Vascomm Solusi Teknologi",
    period: "September 2022 — July 2025",
    points: [
      "Built Smart Residence (Bank BTN) bill-payment platform for web and mobile.",
      "Node.js, Express, Laravel, MySQL, MongoDB, Redis.",
    ],
  },
  {
    title: "Co-Founder",
    org: "PT. Texio Mitra Digitalisasi Indonesia",
    period: "August 2023 — Present",
    current: true,
    points: ["Leading a studio that crafts modern websites and apps for clients."],
  },
  {
    title: "Web Developer",
    org: "LamaLama.id",
    period: "June 2022 — December 2022",
  },
  {
    title: "Frontend Developer",
    org: "PT. Otak Kanan",
    period: "June 2021 — September 2021",
  },
];

export const education: TimelineItem[] = [
  {
    title: "Bachelor of Computer Engineering",
    org: "Politeknik Elektronika Negeri Surabaya",
    period: "August 2022 — January 2024",
    points: [
      "Cumulative GPA: 3.69 / 4.0",
      "Final project: clothing-type classification for lamalama.id with machine learning, Python, and Flask.",
    ],
  },
  {
    title: "Associate Degree of Computer Engineering",
    org: "Politeknik Elektronika Negeri Surabaya",
    period: "May 2019 — August 2022",
    points: [
      "Cumulative GPA: 3.71 / 4.0",
      "Final project: PENS budget realization information system with PHP and MySQL.",
      "Competency certification for dynamic web applications.",
      "Member of ENT (EEPIS News and Network Team), supervised by PENS public relations.",
    ],
  },
];

export const skills = [
  { title: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "Bootstrap"] },
  { title: "Backend", items: ["Laravel", "Node.js", "Express.js", "NestJS", "Python", "C", "WebSocket"] },
  { title: "Database", items: ["MySQL", "MongoDB", "Redis"] },
  { title: "Low-Code", items: ["OutSystems", "Service Studio", "Reactive Web", "Integration (REST/SOAP)"] },
  { title: "Project Management", items: ["Jira", "Trello", "Redmine", "Agile", "Scrum", "Waterfall"] },
  { title: "Creative", items: ["Figma", "Illustrator", "Photoshop", "Adobe XD"] },
  { title: "Soft Skills", items: ["Communication", "Problem Solving", "Critical Thinking"] },
];

export const techLogos = [
  "html5.png",
  "css.png",
  "javascript.png",
  "typescript.png",
  "nextjs.png",
  "nodejs.png",
  "expressjs.png",
  "Laravel.png",
  "php.png",
  "tailwind.png",
  "bootstrap.png",
  "figma.png",
  "after_effect.png",
  "adobe_premiere_pro.png",
].map((f) => ({ src: `/expertise/${f}`, name: f.replace(/\.(png|svg)$/, "").replace(/_/g, " ") }));

export const projects = [
  {
    title: "Smart Residence",
    href: "https://smartresidence.btn.co.id/",
    image: "/projects/1.png",
    tags: ["Mobile", "Website"],
    role: "Fullstack Developer",
    stack: "Node.js, Express.js, Laravel, Sequelize, MySQL, MongoDB, Redis",
    description:
      "Bill payment platform (water, electricity, telephone) for Bank BTN on mobile and web.",
  },
  {
    title: "Media Reaksi Surindo",
    href: "https://play.google.com/store/apps/details?id=com.puk.dunlop.texio.id&hl=id",
    image: "/projects/2.png",
    tags: ["Mobile", "Website"],
    role: "Fullstack Developer",
    stack: "Laravel, MySQL",
    description:
      "Internal and public information platform for PUK Dunlop employee activities.",
  },
  {
    title: "Saim School",
    href: "https://saimfinder.saim.sch.id/",
    image: "/projects/3.png",
    tags: ["Website", "PWA"],
    role: "Fullstack Developer",
    stack: "Next.js, MySQL, MongoDB",
    description: "PWA that makes school pick-ups easier to coordinate for parents.",
  },
  {
    title: "Ez Recruit",
    href: "",
    image: "/projects/4.png",
    tags: ["Website"],
    role: "Frontend Developer",
    stack: "Next.js, NestJS, MySQL",
    description: "Job vacancy platform for companies to find and manage candidates.",
  },
  {
    title: "Luxspace",
    href: "https://luxpace-vascomm-training.netlify.app/",
    image: "/projects/5.png",
    tags: ["Website"],
    role: "Frontend Developer",
    stack: "React",
    description: "Furniture storefront — a personal project built with React.",
  },
  {
    title: "Texio Indonesia",
    href: "https://texio.id/",
    image: "/projects/6.png",
    tags: ["Website"],
    role: "Fullstack Developer",
    stack: "WordPress",
    description:
      "Company profile for Texio, a studio founded by students that grew into a company.",
  },
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];
