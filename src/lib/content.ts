/**
 * All copy, links and asset paths in one place.
 * Texts come from the English frames of the Figma file; replace them with your own.
 * Every image lives in /public/assets (run `npm run assets` to download them from Figma).
 */

export const site = {
  name: "Tomasz Gajda",
  role: "Front-end Developer / UI Designer",
  description:
    "Portfolio of a front-end developer and UI designer: web design, development and maintenance.",
  copyright: { bold: "@2020 Tomasz Gajda ", regular: "All Rights Reserved." },
};

export const nav = [
  { label: "About me", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Portfolio", href: "#portfolio" },
] as const;

export const navCta = { label: "CONTACT ME", href: "#contact" } as const;

/** TODO: replace with your real links. */
export const socials = {
  mail: { label: "Email", href: "mailto:hello@example.com" },
  github: { label: "GitHub", href: "https://github.com/" },
  linkedin: { label: "LinkedIn", href: "https://www.linkedin.com/" },
} as const;

/** The four footer icons are unlabeled in the Figma file; set label + href for each. */
export const footerSocials = [
  { label: "Social link 1", href: "#", icon: "/assets/footer/icon-1.svg", w: 30, h: 30 },
  { label: "Social link 2", href: "#", icon: "/assets/footer/icon-2.svg", w: 30, h: 30 },
  { label: "Social link 3", href: "#", icon: "/assets/footer/icon-3.svg", w: 30, h: 30 },
  { label: "Social link 4", href: "#", icon: "/assets/footer/icon-4.svg", w: 30, h: 28 },
] as const;

export const itberries = {
  title: "IT BERRIES",
  text:
    "I am one of the members of a scientific club that brings together enthusiasts of the Internet and new technologies. At ITberries, we design and develop websites and web applications. Apart from the projects, our biggest undertaking is the Ciemna Strona UX conference, which we are organizing for the sixth time. Working in a club as a Front-End Developer definitely developed my skills in group work and working under time pressure. If you want to know more about us, click the button below!",
  href: "#",
};

export const about = {
  paragraphs: [
    "My name is Tomasz Gajda, I'm a third year Applied Computer Science student at the AGH University of Science and Technology in Krakow. I have been learning Front-End technologies for a year and this time was just enough for me to make sure that this is my place in the industry.",
    "Membership in the science club developed my design skills, which quickly turned into a new hobby. I am fluent in English (spoken and written) and intermediate Spanish. Apart from designing and programming websites, my passion is all kinds of motorsport - from rallies to the very king of motorsport - formula 1.",
  ],
  cta: { label: "EXPLORE", href: "#skills" },
};

/** Offsets (in design px, 1920 frame) position each icon/title/text exactly as in Figma. */
export const services = [
  {
    id: "design",
    title: "DESIGN",
    text: "I can design the website based on your needs and suggestions. I can also create it from scratch by consulting with you during work.",
    icon: { src: "/assets/services/design.png", w: 61, h: 64, left: 48, top: 5 },
    titleLeft: 0,
    textLeft: 85,
    textWidth: 431,
    textTop: 0,
  },
  {
    id: "development",
    title: "DEVELOPMENT",
    text: "Based on a project created by me or another one, sent by you, I can program the website to be fully functional and responsive.",
    icon: { src: "/assets/services/development.png", w: 69, h: 70, left: 0, top: 2 },
    titleLeft: 19,
    textLeft: 52,
    textWidth: 431,
    textTop: 0,
  },
  {
    id: "maintenance",
    title: "MAINTENANCE",
    text: "In case of any problems or the need for changes, I can introduce new functionalities and solutions.",
    icon: { src: "/assets/services/maintenance.png", w: 80, h: 64, left: 0, top: 0 },
    titleLeft: 31,
    textLeft: 65,
    textWidth: 422,
    textTop: 4,
  },
] as const;

export type Skill = {
  label: string;
  src: string;
  w: number;
  h: number;
  kind?: "mongo" | "round";
};

const s = (label: string, file: string, w: number, h: number, kind?: Skill["kind"]): Skill => ({
  label,
  src: `/assets/skills/${file}`,
  w,
  h,
  kind,
});

export const skillGroups: { title: string; items: Skill[] }[] = [
  {
    title: "USING NOW:",
    items: [
      s("HTML5", "html5.svg", 84, 100),
      s("CSS3", "css3.svg", 84, 100),
      s("SASS", "sass.svg", 127, 100),
      s("JAVASCRIPT", "javascript.svg", 96, 100),
      s("REACT", "react.svg", 106, 99),
      s("BOOTSTRAP", "bootstrap.svg", 96, 100),
      s("GIT", "git.png", 96, 100),
      s("FIGMA", "figma.svg", 69, 100),
    ],
  },
  {
    title: "LEARNING:",
    items: [
      s("NODEJS", "nodejs.svg", 85, 100),
      s("MySQL", "mysql.svg", 103, 100),
      s("MONGODB", "mongo-leaf.svg", 42, 86, "mongo"),
      s("TYPESCRIPT", "typescript.svg", 100, 100),
    ],
  },
  {
    title: "OTHER SKILLS:",
    items: [
      s("ENGLISH C1/C2", "english.png", 100, 100),
      s("SPANISH B1/B2", "spanish.png", 96, 100, "round"),
      s("C++", "cpp.png", 89, 100),
      s("C", "c.png", 89, 100),
    ],
  },
];

export type Filter = "all" | "coded" | "designed";

export const filters: { id: Filter; label: string }[] = [
  { id: "all", label: "ALL" },
  { id: "coded", label: "CODED" },
  { id: "designed", label: "DESIGNED" },
];

export const projects = [
  {
    id: "eatsome",
    title: "eatsome.",
    tags: ["coded", "designed"] as Filter[],
    tagline: "coded, designed",
    description: "Restaurant browsing in React.js (Using Yelp API)",
    demo: "#",
    more: "#",
  },
] as const;

export const projectsFooter = "And many more to come!";

export const contactIntro =
  "My name is Tomasz Gajda, I’m a third year Applied Computer Science student at AGH University of Science and Technology in Cracow, Poland.";
