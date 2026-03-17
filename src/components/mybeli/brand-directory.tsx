"use client";

import { useState, useMemo } from "react";
import type { Brand, Category } from "@/types/brand";
import { SearchBar } from "./search-bar";
import { CategoryFilter } from "./category-filter";
import { BrandGrid } from "./brand-grid";
import { searchBrands } from "@/lib/search";

interface BrandDirectoryProps {
  brands: Brand[];
}

export function BrandDirectory({ brands }: BrandDirectoryProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category | "all">("all");

  const filteredBrands = useMemo(() => {
    let result = brands;

    // Filter by category first
    if (selectedCategory !== "all") {
      result = result.filter((b) => b.category === selectedCategory);
    }

    // Then apply fuzzy search
    if (query.trim()) {
      result = searchBrands(result, query);
    }

    return result;
  }, [brands, query, selectedCategory]);

  // Count per category
  const counts = useMemo(() => {
    const all = brands.length;
    const cats = ["fnb", "coffee", "fashion", "beauty", "chocolate", "condiments", "dairy", "biscuits", "haircare", "bags", "perfume", "shoes", "electronics", "lifestyle", "health"] as Category[];
    const record: Record<string, number> = { all };
    for (const cat of cats) {
      record[cat] = brands.filter((b) => b.category === cat).length;
    }
    return record as Record<Category | "all", number>;
  }, [brands]);

  return (
    <div className="flex flex-col gap-8">
      {/* Search */}
      <SearchBar
        value={query}
        onChange={setQuery}
        resultCount={filteredBrands.length}
      />

      {/* Category Filter */}
      <CategoryFilter
        selected={selectedCategory}
        onChange={(cat) => {
          setSelectedCategory(cat);
        }}
        counts={counts}
      />

      {/* Grid */}
      <BrandGrid brands={filteredBrands} searchQuery={query} />
    </div>
  );
}
