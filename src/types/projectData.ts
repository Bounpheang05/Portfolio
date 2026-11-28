import type { Localized } from "../i18n/strings";

export interface Project {
  id: number;
  title: string;
  tag: Localized;
  desc: Localized;
  tech: string[];
  image: string;
  demo: string;
  github: string;
}
