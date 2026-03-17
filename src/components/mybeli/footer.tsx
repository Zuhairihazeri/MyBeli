export function Footer() {
  return (
    <footer className="border-t border-[rgba(74,124,89,0.2)] mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-[#4a7c59] flex items-center justify-center text-xs font-bold text-white">
            M
          </div>
          <span className="font-semibold text-[#e8e8e0]">MyBeli</span>
        </div>
        <p className="text-[#8a9a8a] text-sm text-center">
          Proudly celebrating Malaysian brands 🇲🇾
        </p>
        <p className="text-[#8a9a8a] text-xs">
          Made with 💚 in Malaysia
        </p>
      </div>
    </footer>
  );
}
