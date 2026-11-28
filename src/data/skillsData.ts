import { FaCss3Alt, FaGitAlt, FaHtml5, FaNodeJs, FaReact } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io";
import { RiTailwindCssFill } from "react-icons/ri";
import { SiTypescript } from "react-icons/si";
import type { Skill } from "../types/skillData";

export const Skills: Skill[] = [
  {
    id: 1,
    Icon: FaReact,
    name: "React",
    text: {
      en: "Hooks, context and modern state management",
      lo: "Hooks, context ແລະ ການຈັດການ state ແບບທັນສະໄໝ",
    },
  },
  {
    id: 2,
    Icon: SiTypescript,
    name: "TypeScript",
    text: {
      en: "Type-safe code for apps that scale",
      lo: "ຂຽນໂຄດແບບ type-safe ສຳລັບແອັບທີ່ຂະຫຍາຍໄດ້",
    },
  },
  {
    id: 3,
    Icon: IoLogoJavascript,
    name: "JavaScript",
    text: { en: "Interaction and browser APIs", lo: "ການໂຕ້ຕອບ ແລະ browser API" },
  },
  {
    id: 4,
    Icon: RiTailwindCssFill,
    name: "Tailwind CSS",
    text: {
      en: "Utility-first styling and design systems",
      lo: "ການຈັດສະໄຕລ໌ແບບ utility-first ແລະ design system",
    },
  },
  {
    id: 5,
    Icon: FaHtml5,
    name: "HTML",
    text: {
      en: "Semantic, accessible structure",
      lo: "ໂຄງສ້າງທີ່ມີຄວາມໝາຍ ແລະ ເຂົ້າເຖິງໄດ້",
    },
  },
  {
    id: 6,
    Icon: FaCss3Alt,
    name: "CSS",
    text: {
      en: "Layout, responsive design and motion",
      lo: "Layout, responsive design ແລະ animation",
    },
  },
  {
    id: 7,
    Icon: FaNodeJs,
    name: "Node.js",
    text: { en: "APIs and backend services", lo: "API ແລະ ລະບົບ backend" },
  },
  {
    id: 8,
    Icon: FaGitAlt,
    name: "Git",
    text: {
      en: "Version control and team workflows",
      lo: "ຄວບຄຸມເວີຊັນ ແລະ ການເຮັດວຽກເປັນທີມ",
    },
  },
];
