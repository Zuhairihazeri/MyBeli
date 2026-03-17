import Fuse, { type IFuseOptions } from "fuse.js";
import type { Brand } from "@/types/brand";

const fuseOptions: IFuseOptions<Brand> = {
  keys: [
    { name: "name", weight: 0.5 },
    { name: "tags", weight: 0.3 },
    { name: "description", weight: 0.1 },
    { name: "headquartered", weight: 0.1 },
  ],
  threshold: 0.35,
  includeScore: true,
  minMatchCharLength: 1,
};

export function searchBrands(brands: Brand[], query: string): Brand[] {
  if (!query.trim()) return brands;
  const fuse = new Fuse(brands, fuseOptions);
  return fuse.search(query).map((result) => result.item);
}
