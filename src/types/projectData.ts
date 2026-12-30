import type { Localized } from "../i18n/strings";

export interface Project {
  /** Also picks the placeholder icon in sections/Project.tsx. */
  id: "warehouse" | "buffet" | "split-bill" | "shift-report";
  title: Localized;
  problem: Localized;
  did: Localized;
  tech: string[];
  /**
   * Screenshot path inside `public/`, e.g. "projects/warehouse.webp".
   * Use demo data only. Leave out until the image exists: a clean frame shows instead.
   */
  image?: string;
}
