import { guides } from "@/config/guides";
import type { Collection } from "@/types/content";

export const guidesCollection: Collection = {
    groups: guides,
  load: () => { throw 0; },
};
