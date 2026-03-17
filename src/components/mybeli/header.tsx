import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[rgba(74,124,89,0.2)] bg-[#1a1f1a]/90 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-7 h-7 rounded-lg bg-[#4a7c59] flex items-center justify-center text-sm font-bold text-white">
            M
          </div>
          <span className="font-bold text-lg tracking-tight text-[#e8e8e0] group-hover:text-[#6aaa7a] transition-colors">
            MyBeli
          </span>
        </Link>
        <div className="text-xs text-[#8a9a8a] font-medium">
          🇲🇾 Malaysian Brands Directory
        </div>
      </div>
    </header>
  );
}
