export type StackCategoryId =
  | "frontend"
  | "backend-data"
  | "testing-ci"
  | "tools"
  | "methods"
  | "systems-desktop";

export interface StackCategory {
  id: StackCategoryId;
  index: string;
  label: string;
  items: string[];
}

export const STACK_CATEGORIES: StackCategory[] = [
  {
    id: "frontend",
    index: "01",
    label: "Frontend",
    items: [
      "React 18/19",
      "Next.js",
      "Astro",
      "TypeScript",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "HTML5/CSS3",
      "Sass",
      "Material UI",
      "Shadcn/UI",
      "Three.js",
      "Zustand",
      "Redux/RTK",
    ],
  },
  {
    id: "backend-data",
    index: "02",
    label: "Backend & Data",
    items: [
      "Node.js",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "SQL/SQLite",
      "Firebase",
      "Firestore",
      "Supabase",
      "Axios",
      "Zod",
      "SQLAlchemy",
      "JWT",
      "Azure",
    ],
  },
  {
    id: "testing-ci",
    index: "03",
    label: "Testing & CI",
    items: ["Vitest", "React Testing Library", "GitHub Actions", "Husky", "ESLint"],
  },
  {
    id: "tools",
    index: "04",
    label: "Tools",
    items: [
      "Postman",
      "Bruno",
      "Git/GitHub",
      "Vite",
      "Webpack",
      "Docker",
      "Linux",
      "pnpm",
      "Bun",
    ],
  },
  {
    id: "methods",
    index: "05",
    label: "Methods",
    items: [
      "Hermes",
      "OpenCode",
      "Obsidian",
      "Claude",
      "Open Design",
      "Handy",
      "Wipr Flow",
      "Scrum",
      "Flutter/Dart",
    ],
  },
  {
    id: "systems-desktop",
    index: "06",
    label: "Systems & Desktop",
    items: ["Rust", "Tauri", "Go"],
  },
];

export const STACK_MARQUEE: string[] = (() => {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const cat of STACK_CATEGORIES) {
    for (const item of cat.items) {
      if (!seen.has(item)) {
        seen.add(item);
        out.push(item);
      }
    }
  }
  return out;
})();
