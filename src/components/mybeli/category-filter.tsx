"use client";

import { CATEGORY_LABELS, CATEGORY_EMOJIS } from "@/types/brand";
import type { Category } from "@/types/brand";
import { cn } from "@/lib/utils";

const CATEGORIES: Array<Category | "all"> = [
  "all",
  "fnb",
  "coffee",
  "fashion",
  "beauty",
  "chocolate",
  "condiments",
  "dairy",
  "biscuits",
  "haircare",
  "bags",
  "perfume",
  "shoes",
  "electronics",
  "lifestyle",
  "health",
];

interface CategoryFilterProps {
  selected: Category | "all";
  onChange: (category: Category | "all") => void;
  counts: Record<Category | "all", number>;
}

export function CategoryFilter({ selected, onChange, counts }: CategoryFilterProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
      {CATEGORIES.map((cat) => {
        const isSelected = selected === cat;
        return (
          <button
            key={cat}
            onClick={() => onChange(cat)}
            className={cn(
              "flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200",
              isSelected
                ? "bg-[#4a7c59] border-[#4a7c59] text-white shadow-md shadow-[rgba(74,124,89,0.3)]"
                : "bg-[#242b24] border-[rgba(74,124,89,0.2)] text-[#8a9a8a] hover:border-[#4a7c59] hover:text-[#c8d4a2]"
            )}
          >
            <span>{CATEGORY_EMOJIS[cat]}</span>
            <span>{CATEGORY_LABELS[cat]}</span>
            <span
              className={cn(
                "text-xs px-1.5 py-0.5 rounded-full",
                isSelected
                  ? "bg-white/20 text-white"
                  : "bg-[#1a1f1a] text-[#8a9a8a]"
              )}
            >
              {counts[cat]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
