import brands from "@/data/brands.json";
import type { Brand } from "@/types/brand";
import { CATEGORY_LABELS, CATEGORY_EMOJIS } from "@/types/brand";
import { Header } from "@/components/mybeli/header";
import { Footer } from "@/components/mybeli/footer";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ExternalLink, MapPin, Calendar, Tag } from "lucide-react";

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

export async function generateStaticParams() {
  return (brands as Brand[]).map((brand) => ({ slug: brand.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const brand = (brands as Brand[]).find((b) => b.slug === slug);
  if (!brand) return {};
  return {
    title: `${brand.name} — MyBeli`,
    description: brand.description,
  };
}

export default async function BrandPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const brand = (brands as Brand[]).find((b) => b.slug === slug);

  if (!brand) notFound();

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-3xl mx-auto w-full px-4 sm:px-6 py-10">
        {/* Back button */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[#8a9a8a] hover:text-[#6aaa7a] transition-colors mb-8 text-sm group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
          Back to all brands
        </Link>

        {/* Brand Header */}
        <div className="bg-[#242b24] border border-[rgba(74,124,89,0.2)] rounded-3xl p-8 mb-6">
          <div className="flex items-start gap-6">
            {/* Avatar */}
            <div
              className={`w-20 h-20 rounded-2xl ${getColor(brand.name)} flex items-center justify-center text-white font-bold text-4xl flex-shrink-0 shadow-lg`}
            >
              {brand.name.charAt(0).toUpperCase()}
            </div>

            <div className="flex-1 min-w-0">
              <h1 className="text-2xl sm:text-3xl font-bold text-[#e8e8e0] leading-tight">
                {brand.name}
              </h1>
              <span className="inline-flex items-center gap-1.5 text-sm text-[#6aaa7a] bg-[rgba(74,124,89,0.15)] border border-[rgba(74,124,89,0.2)] px-3 py-1 rounded-full mt-2 font-medium">
                {CATEGORY_EMOJIS[brand.category]} {CATEGORY_LABELS[brand.category]}
              </span>

              {/* Meta info */}
              <div className="flex flex-wrap gap-4 mt-4">
                {brand.founded && (
                  <div className="flex items-center gap-1.5 text-sm text-[#8a9a8a]">
                    <Calendar size={14} className="text-[#4a7c59]" />
                    Founded {brand.founded}
                  </div>
                )}
                {brand.headquartered && (
                  <div className="flex items-center gap-1.5 text-sm text-[#8a9a8a]">
                    <MapPin size={14} className="text-[#4a7c59]" />
                    {brand.headquartered}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Description */}
          <p className="text-[#8a9a8a] mt-6 leading-relaxed text-base">
            {brand.description}
          </p>

          {/* Tags */}
          {brand.tags.length > 0 && (
            <div className="mt-5">
              <div className="flex items-center gap-2 mb-2">
                <Tag size={13} className="text-[#4a7c59]" />
                <span className="text-xs text-[#8a9a8a] font-medium uppercase tracking-wider">Tags</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {brand.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-sm text-[#c8d4a2] bg-[#1a1f1a] border border-[rgba(74,124,89,0.2)] px-3 py-1 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Visit website */}
          <div className="mt-6 pt-6 border-t border-[rgba(74,124,89,0.15)]">
            <a
              href={brand.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#4a7c59] hover:bg-[#5a8c69] text-white font-medium px-6 py-3 rounded-xl transition-colors duration-200 shadow-md shadow-[rgba(74,124,89,0.3)]"
            >
              Visit Official Website
              <ExternalLink size={16} />
            </a>
          </div>
        </div>

        {/* More from same category */}
        <div className="mt-8">
          <h2 className="text-[#8a9a8a] text-sm font-medium uppercase tracking-wider mb-4">
            More {CATEGORY_LABELS[brand.category]} Brands
          </h2>
          <div className="flex flex-wrap gap-2">
            {(brands as Brand[])
              .filter((b) => b.category === brand.category && b.slug !== brand.slug)
              .slice(0, 6)
              .map((b) => (
                <Link
                  key={b.slug}
                  href={`/brand/${b.slug}`}
                  className="text-sm text-[#6aaa7a] bg-[rgba(74,124,89,0.1)] border border-[rgba(74,124,89,0.2)] px-3 py-1.5 rounded-full hover:bg-[rgba(74,124,89,0.2)] transition-colors"
                >
                  {b.name}
                </Link>
              ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
