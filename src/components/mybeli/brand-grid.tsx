import type { Brand } from "@/types/brand";
import { BrandCard } from "./brand-card";
import { SearchX } from "lucide-react";

interface BrandGridProps {
  brands: Brand[];
  searchQuery: string;
}

export function BrandGrid({ brands, searchQuery }: BrandGridProps) {
  if (brands.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
        <SearchX size={48} className="text-[#4a7c59] opacity-50" />
        <div>
          <p className="text-[#e8e8e0] font-medium text-lg">No brands found</p>
          <p className="text-[#8a9a8a] text-sm mt-1">
            {searchQuery
              ? `No results for "${searchQuery}". Try a different keyword.`
              : "No brands in this category yet."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {brands.map((brand) => (
        <BrandCard key={brand.slug} brand={brand} />
      ))}
    </div>
  );
}
