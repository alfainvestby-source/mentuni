import type { Lang } from "../lib/i18n";
import { en, type Content } from "./en";
import { et } from "./et";
import { fi } from "./fi";

export const CONTENT: Record<Lang, Content> = { en, et, fi };
export type { Content };
