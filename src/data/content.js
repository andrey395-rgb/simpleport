import mspLogo from "../assets/projects/msp-logo.jpg";
import msp1 from "../assets/projects/msp-1.jpg";
import msp2 from "../assets/projects/msp-2.jpg";
import msp3 from "../assets/projects/msp-3.jpg";
import cssecIcon from "../assets/assets/cssec-website.png";
import cssec1 from "../assets/projects/cssec-1.jpg";
import cssec2 from "../assets/projects/cssec-2.jpg";
import cssec3 from "../assets/projects/cssec-3.jpg";
import cssec4 from "../assets/projects/cssec-4.jpg";
import golemIcon from "../assets/assets/delisoft.png";
import golem1 from "../assets/projects/golem-1.jpg";
import golem2 from "../assets/projects/golem-2.jpg";
import golem3 from "../assets/projects/golem-3.jpg";
import golem4 from "../assets/projects/golem-4.jpg";
import jebranIcon from "../assets/assets/Jebran_thumbnail.png";
import jebran1 from "../assets/projects/jebran-1.jpg";
import jebran2 from "../assets/projects/jebran-2.jpg";
import jebran3 from "../assets/projects/jebran-3.jpg";
import jebran4 from "../assets/projects/jebran-4.jpg";
import jebran5 from "../assets/projects/jebran-5.jpg";
import jebran6 from "../assets/projects/jebran-6.jpg";

import sentimentIcon from "../assets/assets/sentiment.png";
import wsi1 from "../assets/projects/wsi-1.jpg";
import wsi2 from "../assets/projects/wsi-2.jpg";
import wsi3 from "../assets/projects/wsi-3.jpg";
import bulletinIcon from "../assets/projects/bulletin-icon.png";
import bulletin1 from "../assets/projects/bulletin-1.jpg";
import bulletin2 from "../assets/projects/bulletin-2.jpg";
import bulletin3 from "../assets/projects/bulletin-3.jpg";
import bulletin4 from "../assets/projects/bulletin-4.jpg";
import bakunaIcon from "../assets/projects/bakuna-icon.png";
import bakuna1 from "../assets/projects/bakuna-1.jpg";
import bakuna2 from "../assets/projects/bakuna-2.jpg";
import bakuna3 from "../assets/projects/bakuna-3.jpg";
import spotiIcon from "../assets/assets/Art/SpotiDupe/Cover.png";

export const EMAIL = "chubbyramirez103@gmail.com";

export const socials = [
  { label: "GitHub", href: "https://github.com/andrey395-rgb" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/andrey-ramirez-b024a9303/" },
  { label: "Facebook", href: "https://www.facebook.com/nathanandrey.ramirez" },
];

// tile: background behind the project icon. cover: icon fills the tile.
export const projects = [
  {
    id: "msp-convention",
    featured: true,
    title: "MSP Davao Research Convention 2026",
    kind: "Event website",
    role: "Project manager & frontend developer",
    tile: "#275b1d",
    icon: mspLogo,
    cover: true,
    summary:
      "The official site for the Mathematical Society of the Philippines Davao Region Chapter's 2026 research convention.",
    description:
      "A home base for the two-day convention: what it's about, the full program with speakers, announcements, partners, and registration. Built for mathematicians, educators, researchers and students coming in from across the Philippines.",
    did: [
      "Led the team as project manager: set milestones, ran the timeline and kept design and development in sync with the organizers.",
      "Built frontend pages and components for the site.",
      "Shipped it ahead of the October 2026 convention.",
    ],
    stack: ["Vite", "Vercel"],
    shots: [msp1, msp2, msp3],
    links: [{ label: "Visit site", href: "https://msp-convention-website.vercel.app/" }],
  },
  {
    id: "cssec",
    title: "CSSEC Website",
    kind: "Student org website",
    role: "Frontend developer",
    tile: "#3a1663",
    icon: cssecIcon,
    summary:
      "The official website of Ateneo de Davao's Computer Studies Student Executive Council.",
    description:
      "An information hub for computer studies students: upcoming events with date filters, the council's activities, officers, and where to find CSSEC online.",
    did: [
      "Built the site on a responsive, reusable component structure.",
      "Made the events, projects and officers pages data-driven, and kept heavy assets loading efficiently in production.",
      "Deployed the frontend to Netlify and the backend to Hostinger, and fixed production build issues with routing and assets on my own.",
    ],
    stack: ["React", "Netlify", "Hostinger"],
    shots: [cssec1, cssec2, cssec3, cssec4],
    links: [{ label: "Visit site", href: "https://addu-cssec-website.netlify.app/" }],
  },
  {
    id: "golem-elemental",
    title: "Golem Elemental",
    kind: "Minecraft add-on, commercial release",
    role: "Game developer at Delisoft Studios",
    tile: "#1f2a2b",
    icon: golemIcon,
    summary:
      "A Minecraft Bedrock add-on of companion golems, sold on the Minecraft Marketplace.",
    description:
      "Golem Elemental adds a set of custom pet golems, each with its own look, personality and abilities, built to fit right into the Overworld. It launched on the Minecraft Marketplace in March 2026.",
    did: [
      "Engineered the core gameplay logic and technical framework of the add-on.",
      "Programmed custom entity behaviors, animations and interaction events with Bedrock behavior packs and JSON.",
      "Wrote the AI routines and mechanics for the pets, including the Eclipsid, and balanced them for normal play.",
    ],
    stack: ["Minecraft Bedrock", "Behavior packs", "JSON"],
    shots: [golem1, golem2, golem3, golem4],
    links: [
      {
        label: "See it on the Marketplace",
        href: "https://www.bedrockexplorer.com/@delisoft-studios/golem-elemental",
      },
    ],
  },
  {
    id: "jebran",
    title: "Jebran Miki Website",
    kind: "E-commerce platform",
    role: "Fullstack developer",
    tile: "#f1c86a",
    icon: jebranIcon,
    summary: "A full-stack store and back-office for the Jebran Miki Company.",
    description:
      "An online store paired with the tools the business runs on: users, products, inventory, orders, sales and production, all in one system, with online payments through PayMongo.",
    did: [
      "Built the platform with a Django backend and a Vite + React frontend.",
      "Implemented the management modules for users, products, inventory, orders, sales and production.",
      "Built admin tools for tracking ingredient stock and expiry, managing suppliers, and sending resupply orders.",
    ],
    stack: ["Python", "Django", "React", "Vite", "Tailwind CSS", "PayMongo"],
    shots: [jebran1, jebran2, jebran3, jebran4, jebran5, jebran6],
    links: [{ label: "View code", href: "https://github.com/BVADBuenviaje/Jebran-Website-Final" }],
  },
  {
    id: "sentiment-wsi",
    title: "Website Satisfaction Index",
    kind: "Machine learning project",
    role: "Developer",
    tile: "#2b2d2f",
    icon: sentimentIcon,
    summary:
      "Scores how satisfied users are with a website by reading what they write about it.",
    description:
      "A desktop app that turns written user feedback into a Website Satisfaction Index (WSI). Comments become word vectors, get compared by cosine similarity, and are sorted into positive, neutral and negative, so two sites can be compared side by side.",
    did: [
      "Built the GUI in Python with Tkinter, and the math with NumPy.",
      "Designed a modular NLP pipeline that vectorizes feedback and classifies sentiment automatically.",
      "Added tools to register new sites, add single comments, and batch-upload comment files by browsing or drag and drop, with each analysis saved as a summary report.",
    ],
    stack: ["Python", "Tkinter", "NumPy", "pandas", "NLP"],
    shots: [wsi1, wsi2, wsi3],
    links: [
      {
        label: "View code",
        href: "https://github.com/andrey395-rgb/Sentiment-based-Website-Satisfaction-Index-Using-Word-Vectors",
      },
    ],
  },
  {
    id: "barangay-bulletin",
    title: "Barangay Bulletin",
    kind: "Laravel web app, class project",
    role: "Developer",
    tile: "#23553a",
    icon: bulletinIcon,
    summary:
      "An announcement board where barangay officials post updates and residents read and comment.",
    description:
      "A community bulletin for Barangay Matina Crossing in Davao City. Residents can search announcements, filter them by category and tag, and comment once they sign in. Officials with an author profile can write new posts or save drafts. Built for my Full-Stack Web Development course.",
    did: [
      "Built it with Laravel 12, Eloquent, SQLite and Tailwind CSS, with search, category and tag filters, pagination and a pinned post that always shows first.",
      "Modeled the data with Eloquent relationships: accounts to author profiles, authors to posts, posts and residents to comments, and posts to tags through a pivot table.",
      "Validated every form with Form Requests, so only officials can post and comments need real content.",
      "Wrote factories and seeders that fill the site with authors, 51 posts, tags and comments.",
    ],
    stack: ["Laravel", "PHP", "Eloquent", "SQLite", "Tailwind CSS", "Blade"],
    shots: [bulletin1, bulletin2, bulletin3, bulletin4],
    links: [{ label: "View code", href: "https://github.com/andrey395-rgb/LabActivity11-Ramirez" }],
  },
  {
    id: "bakuna-tracker",
    title: "Barangay Bakuna Tracker",
    kind: "Laravel web app, class project",
    role: "Developer",
    tile: "#f2d7c4",
    icon: bakunaIcon,
    summary:
      "A vaccination dashboard for a barangay health center, flagging overdue shots at a glance.",
    description:
      "A sign-in dashboard for the Barangay Matina Crossing Health Center vaccination desk. It shows totals by status, warns about overdue vaccinations, lists who needs a follow-up, and has the full vaccine schedule on its own page. Built for my Full-Stack Web Development course.",
    did: [
      "Built the pages with Blade layouts and reusable components: stat cards that take props and panels that take slots.",
      "Made the alert banner and follow-up list react to the data with Blade conditionals and loops.",
      "Added a login so only signed-in staff see the dashboard, with the schedule seeded into SQLite.",
      "Styled it with Tailwind CSS through Vite, and fixed the schedule table so it fits on phones.",
    ],
    stack: ["Laravel", "PHP", "Blade", "SQLite", "Tailwind CSS", "Vite"],
    shots: [bakuna1, bakuna2, bakuna3],
    links: [{ label: "View code", href: "https://github.com/andrey395-rgb/LabActivity9-Ramirez" }],
  },
  {
    id: "spotidupe",
    hidden: true, // hidden until screenshots are ready
    title: "SpotiDupe",
    kind: "Mobile app",
    role: "Developer",
    tile: "#203624",
    icon: spotiIcon,
    summary: "A Spotify-style music streaming app for Android, built with Flutter and Firebase.",
    description:
      "A music streaming app with accounts, a home feed of new songs and playlists, a song player, and favorites that follow you across devices. Songs and user data live in Firebase, and the app has light and dark modes.",
    did: [
      "Built the app in Flutter and Dart with a layered structure: presentation, domain and data, wired together with get_it.",
      "Added sign up and sign in with Firebase Authentication, and stored songs, users and favorites in Cloud Firestore.",
      "Built the song player with just_audio, and managed app state with Bloc, including a light/dark theme that is remembered between launches.",
    ],
    stack: ["Flutter", "Dart", "Firebase", "Bloc", "just_audio"],
    shots: [],
    links: [{ label: "View code", href: "https://github.com/andrey395-rgb/spotidupe" }],
  },
];

// Organizations and clients. Names only until each one approves logo use.
export const workedWith = [
  { name: "Mathematical Society of the Philippines, Davao Region Chapter", role: "Client" },
  { name: "Jebran Miki", role: "Client" },
  { name: "Delisoft Studios", role: "Game developer" },
  { name: "SAMAHAN Systems Development", role: "Developer team" },
  { name: "CSSEC, Ateneo de Davao", role: "Student council" },
];

export const experience = [
  {
    org: "SAMAHAN Systems Development",
    role: "Frontend developer",
    points: [
      "Build university-wide web apps for Ateneo de Davao with UI/UX designers and backend engineers.",
      "Set milestones and manage timelines so tools ship ahead of major cluster events.",
      "Write system architecture docs and user manuals so projects are easy to hand over.",
    ],
  },
  {
    org: "CSSEC Source Code Committee",
    role: "Project head",
    points: [
      "Ran the development team's milestones and timelines for cluster events.",
      "Kept architecture docs and user manuals up to date for long-term upkeep.",
    ],
  },
  {
    org: "SAMAHAN Department of Academic Affairs",
    role: "CS cluster academic affairs assistant head",
    points: ["Help lead initiatives that address academic concerns of the CS cluster."],
  },
  {
    org: "Delisoft Studios",
    role: "Roblox & Minecraft game developer",
    points: [
      "Built inventory and shop UIs with working game logic behind them.",
      "Made a full obstacle course game with progress tracking, checkpoint saving and teleports.",
      "Modeled and programmed companion entities, and the behaviors for a vehicle pack: two cars, a motorcycle, a boat and a helicopter.",
    ],
  },
];

export const skills = [
  { group: "Frontend", items: ["HTML", "CSS", "JavaScript", "React", "Vite"] },
  { group: "Backend & data", items: ["Python", "Django", "PHP", "MySQL", "PostgreSQL", "Firebase"] },
  { group: "Other languages", items: ["Java", "C", "C++", "Dart / Flutter"] },
  { group: "Games", items: ["Roblox Luau", "Minecraft Bedrock add-ons"] },
];
