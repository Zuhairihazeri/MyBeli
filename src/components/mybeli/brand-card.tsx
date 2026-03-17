import Link from "next/link";
import type { Brand } from "@/types/brand";
import { CATEGORY_LABELS, CATEGORY_EMOJIS } from "@/types/brand";
import { ExternalLink } from "lucide-react";

const INITIAL_COLORS = [
  "bg-[#4a7c59]",
  "bg-[#3a6b7a]",
  "bg-[#5c5a7a]",
  "bg-[#7a5a4a]",
  "bg-[#6a7a4a]",
  "bg-[#7a4a6a]",
];

function getColor(name: string): string {
  const index = name.charCodeAt(0) % INITIAL_COLORS.length;
  return INITIAL_COLORS[index];
}

interface BrandCardProps {
  brand: Brand;
}

export function BrandCard({ brand }: BrandCardProps) {
  return (
    <Link
      href={`/brand/${brand.slug}`}
      className="group block bg-[#242b24] border border-[rgba(74,124,89,0.15)] rounded-2xl p-5 hover:border-[rgba(74,124,89,0.5)] hover:bg-[#2d362d] transition-all duration-200 hover:shadow-lg hover:shadow-[rgba(74,124,89,0.1)] hover:-translate-y-0.5"
    >
      <div className="flex items-start gap-4">
        {/* Initial Avatar */}
        <div
          className={`w-12 h-12 rounded-xl ${getColor(brand.name)} flex items-center justify-center text-white font-bold text-xl flex-shrink-0`}
        >
          {brand.name.charAt(0).toUpperCase()}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold text-[#e8e8e0] text-base leading-tight group-hover:text-[#6aaa7a] transition-colors truncate">
              {brand.name}
            </h3>
            <ExternalLink
              size={14}
              className="text-[#8a9a8a] opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 mt-0.5"
            />
          </div>

          {/* Category badge */}
          <span className="inline-flex items-center gap-1 text-xs text-[#6aaa7a] bg-[rgba(74,124,89,0.15)] px-2 py-0.5 rounded-full mt-1 font-medium">
            {CATEGORY_EMOJIS[brand.category]} {CATEGORY_LABELS[brand.category]}
          </span>

          {/* Description */}
          <p className="text-[#8a9a8a] text-sm mt-2 line-clamp-2 leading-relaxed">
            {brand.description}
          </p>

          {/* Tags */}
          {brand.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
              {brand.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="text-xs text-[#8a9a8a] bg-[#1a1f1a] border border-[rgba(74,124,89,0.1)] px-2 py-0.5 rounded-full"
                >
                  {tag}
                </span>
              ))}
              {brand.tags.length > 3 && (
                <span className="text-xs text-[#8a9a8a] px-1">
                  +{brand.tags.length - 3}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
