import type { IconType } from "react-icons";
import type { Localized } from "../i18n/strings";

export interface Skill {
  id: number;
  Icon: IconType;
  name: string;
  text: Localized;
}
