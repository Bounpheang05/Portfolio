import type { IconType } from "react-icons";
import type { Localized } from "../i18n/strings";

export interface SkillGroup {
  id: string;
  Icon: IconType;
  title: Localized;
  /** Tool names stay as-is; give a { en, lo } pair only when the name has words to translate. */
  items: (string | Localized)[];
}
