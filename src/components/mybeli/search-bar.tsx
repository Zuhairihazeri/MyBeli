"use client";

import { Search, X } from "lucide-react";
import { useRef } from "react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  resultCount?: number;
}

export function SearchBar({ value, onChange, resultCount }: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="relative group">
        <Search
          className="absolute left-4 top-1/2 -translate-y-1/2 text-[#4a7c59] transition-colors"
          size={20}
        />
        <input
          ref={inputRef}
          autoFocus
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search Malaysian brands..."
          className="w-full h-14 pl-12 pr-12 rounded-2xl border border-[rgba(74,124,89,0.3)] bg-[#242b24] text-[#e8e8e0] placeholder:text-[#8a9a8a] text-base outline-none focus:border-[#4a7c59] focus:ring-2 focus:ring-[rgba(74,124,89,0.2)] transition-all shadow-lg"
        />
        {value && (
          <button
            onClick={() => {
              onChange("");
              inputRef.current?.focus();
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8a9a8a] hover:text-[#e8e8e0] transition-colors"
          >
            <X size={18} />
          </button>
        )}
      </div>
      {value && (
        <p className="text-center text-[#8a9a8a] text-sm mt-3">
          {resultCount === 0
            ? "No brands found — try a different search"
            : `${resultCount} brand${resultCount !== 1 ? "s" : ""} found`}
        </p>
      )}
    </div>
  );
}
