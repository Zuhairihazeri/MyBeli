import brands from "@/data/brands.json";
import type { Brand } from "@/types/brand";
import { BrandDirectory } from "@/components/mybeli/brand-directory";
import { Header } from "@/components/mybeli/header";
import { Footer } from "@/components/mybeli/footer";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 sm:px-6 py-10">
        {/* Hero */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-[rgba(74,124,89,0.15)] border border-[rgba(74,124,89,0.3)] rounded-full px-4 py-1.5 text-sm text-[#6aaa7a] font-medium mb-5">
            🇲🇾 Supporting Local, Always
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-[#e8e8e0] leading-tight">
            Discover{" "}
            <span className="text-[#6aaa7a]">Malaysian</span>
            <br />
            Brands You Love
          </h1>
          <p className="text-[#8a9a8a] mt-4 text-lg max-w-xl mx-auto leading-relaxed">
            Search and explore the best homegrown Malaysian brands — from F&amp;B and fashion to beauty, chocolate, and more.
          </p>
        </div>

        {/* Brand Directory (search + filters + grid) */}
        <BrandDirectory brands={brands as Brand[]} />
      </main>

      <Footer />
    </div>
  );
}
