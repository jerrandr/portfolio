export const site = {
  name: "Jerry Randriamandimby",
  role: "Software, AI & Automation Developer",
  description:
    "Software developer focused on systems programming, practical machine learning, and building reliable applications.",
  location: "Madagascar",
  focusAreas: ["C / C++ Systems", "Python & Machine Learning", "Web / Mobile / Automation"],
  email: "randryjerry@gmail.com",
  cvUrl: null as string | null,
  copyright: "Jerry Randriamandimby",
};

export const nav = [
  { label: "About me", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#portfolio" },
] as const;

export const navCta = { label: "CONTACT ME", href: "#contact" } as const;

export const socials = [
  { label: "Email", shortLabel: "@", href: `mailto:${site.email}` },
  { label: "GitHub", shortLabel: "GH", href: "https://github.com/jerrandr" },
  {
    label: "LinkedIn",
    shortLabel: "in",
    href: "https://www.linkedin.com/in/jerryrandry",
  },
] as const;

export const about = {
  paragraphs: [
    "I’m Jerry Randriamandimby, a software developer from Madagascar focused on systems programming, practical machine learning, and automation-minded engineering.",
    "I enjoy turning technical problems into clear, reliable software—from C and C++ projects involving HTTP servers and inter-process communication to Python machine-learning exercises. I’m also interested in building applications with modern web, mobile, and low-code tools.",
  ],
  cta: { label: "EXPLORE PROJECTS", href: "#portfolio" },
};

export const services = [
  {
    id: "ai-data",
    title: "AI & DATA",
    glyph: "AI",
    text: "Explore practical machine learning and data workflows, including a Python linear-regression project trained with gradient descent.",
  },
  {
    id: "systems",
    title: "SYSTEMS ENGINEERING",
    glyph: "C++",
    text: "Build close-to-the-metal software, from a C++98 HTTP/1.1 server to C projects using UNIX signals and graphical libraries.",
  },
  {
    id: "applications",
    title: "APPLICATION DEVELOPMENT",
    glyph: "</>",
    text: "Work across web, mobile, and low-code platforms to connect useful interfaces with dependable application logic.",
  },
] as const;

export type Skill = { label: string; glyph: string };

export const skillGroups: { title: string; items: Skill[] }[] = [
  {
    title: "LANGUAGES",
    items: [
      { label: "Python", glyph: "PY" },
      { label: "C", glyph: "C" },
      { label: "C++", glyph: "C++" },
      { label: "Java", glyph: "JV" },
      { label: "JavaScript", glyph: "JS" },
      { label: "TypeScript", glyph: "TS" },
      { label: "PHP", glyph: "PHP" },
      { label: "Dart", glyph: "D" },
      { label: "SQL", glyph: "SQL" },
      { label: "HTML / CSS", glyph: "</>" },
    ],
  },
  {
    title: "FRAMEWORKS & PLATFORMS",
    items: [
      { label: "Next.js / React", glyph: "N / R" },
      { label: "Flutter", glyph: "FL" },
      { label: "Java Swing", glyph: "JV" },
      { label: "n8n", glyph: "n8n" },
      { label: "Kappti", glyph: "K" },
    ],
  },
  {
    title: "DATABASES & DEVOPS",
    items: [
      { label: "PostgreSQL / pgvector", glyph: "PG" },
      { label: "Supabase", glyph: "SB" },
      { label: "MariaDB", glyph: "DB" },
      { label: "Docker", glyph: "DK" },
      { label: "Nginx", glyph: "NX" },
      { label: "Git", glyph: "GT" },
      { label: "Linux", glyph: "LX" },
    ],
  },
];

export type ProjectCategory = "ai-data" | "systems" | "python";

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  categoryLabel: string;
  tagline: string;
  description: string;
  stack: string[];
  mark: string;
  github: string;
};

export const filters: { id: "all" | ProjectCategory; label: string }[] = [
  { id: "all", label: "ALL" },
  { id: "ai-data", label: "AI & DATA" },
  { id: "systems", label: "SYSTEMS & C/C++" },
  { id: "python", label: "PYTHON PROJECTS" },
];

export const projects: Project[] = [
  {
    id: "ft_linear_regression",
    title: "ft_linear_regression",
    category: "ai-data",
    categoryLabel: "AI & DATA",
    tagline: "Gradient descent · predictive modeling",
    description:
      "A Python machine-learning exercise that predicts vehicle prices from mileage with a linear-regression model trained by gradient descent.",
    stack: ["Python", "Machine learning", "Gradient descent"],
    mark: "θ",
    github: "https://github.com/jerrandr/ft_linear_regression",
  },
  {
    id: "webserve",
    title: "webserve",
    category: "systems",
    categoryLabel: "SYSTEMS & C/C++",
    tagline: "HTTP/1.1 · server architecture",
    description:
      "A lightweight C++98 HTTP/1.1 server with configuration for hosts, routes, request methods, uploads, and error pages.",
    stack: ["C++98", "HTTP/1.1", "Make"],
    mark: "HTTP",
    github: "https://github.com/jerrandr/webserve",
  },
  {
    id: "2D-Game-Engine-C",
    title: "2D Game Engine C",
    category: "systems",
    categoryLabel: "SYSTEMS & C/C++",
    tagline: "MiniLibX · graphics · path validation",
    description:
      "A grid-based C game engine that parses maps, renders a 2D world, handles input, and checks paths with flood fill.",
    stack: ["C", "MiniLibX", "Flood fill"],
    mark: "2D",
    github: "https://github.com/jerrandr/2D-Game-Engine-C",
  },
  {
    id: "minitalk",
    title: "minitalk",
    category: "systems",
    categoryLabel: "SYSTEMS & C/C++",
    tagline: "Inter-process communication · UNIX signals",
    description:
      "A C client and server that encode and transmit messages between processes using SIGUSR1 and SIGUSR2.",
    stack: ["C", "UNIX signals", "IPC"],
    mark: "IPC",
    github: "https://github.com/jerrandr/minitalk",
  },
  {
    id: "cpp-coding-challenges",
    title: "C++ Modules",
    category: "systems",
    categoryLabel: "SYSTEMS & C/C++",
    tagline: "Object-oriented programming · C++98",
    description:
      "A collection of exercises covering C++ fundamentals, classes, inheritance, exceptions, templates, and the STL.",
    stack: ["C++98", "OOP", "STL"],
    mark: "C++",
    github: "https://github.com/jerrandr/cpp-coding-challenges",
  },
  {
    id: "Tic_Tac_Toe",
    title: "Command-Line Tic-Tac-Toe",
    category: "python",
    categoryLabel: "PYTHON PROJECTS",
    tagline: "Terminal game · input validation",
    description:
      "A lightweight Python terminal game with a local bot, invalid-move checks, and win or tie detection.",
    stack: ["Python", "CLI", "Game logic"],
    mark: "XO",
    github: "https://github.com/jerrandr/Tic_Tac_Toe",
  },
];

export const projectsFooter = "A selection of projects from my GitHub profile.";
export const contactIntro =
  "Have a project, technical question, or opportunity in mind? Get in touch directly or find me on GitHub and LinkedIn.";
