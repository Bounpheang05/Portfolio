import {
  HiOutlineCodeBracket,
  HiOutlineDevicePhoneMobile,
  HiOutlinePrinter,
  HiOutlineServerStack,
  HiOutlineWrenchScrewdriver,
} from "react-icons/hi2";
import type { SkillGroup } from "../types/skillData";

export const skillGroups: SkillGroup[] = [
  {
    id: "web",
    Icon: HiOutlineCodeBracket,
    title: { en: "Web", lo: "ເວັບ" },
    items: ["React", "Next.js", "TypeScript", "JavaScript", "HTML", "CSS", "Tailwind CSS", "Zustand", "Vite"],
  },
  {
    id: "backend",
    Icon: HiOutlineServerStack,
    title: { en: "Backend", lo: "Backend" },
    items: ["Node.js", "Express", "MongoDB", "REST APIs"],
  },
  {
    id: "mobile",
    Icon: HiOutlineDevicePhoneMobile,
    title: { en: "Mobile", lo: "ແອັບມືຖື" },
    items: ["Flutter", "Riverpod"],
  },
  {
    id: "desktop",
    Icon: HiOutlinePrinter,
    title: { en: "Desktop and printing", lo: "ແອັບເດັສທັອບ ແລະ ການພິມ" },
    items: ["Electron", { en: "ESC/POS thermal printers", lo: "ເຄື່ອງພິມຄວາມຮ້ອນ ESC/POS" }],
  },
  {
    id: "tools",
    Icon: HiOutlineWrenchScrewdriver,
    title: { en: "Testing and tools", lo: "ການທົດສອບ ແລະ ເຄື່ອງມື" },
    items: ["Vitest", "Git", "GitHub"],
  },
];
