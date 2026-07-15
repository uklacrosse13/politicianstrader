"use client";

import { useRouter } from "next/navigation";
import { useState, FormEvent } from "react";

export default function SearchBar({
  initialValue = "",
  size = "default",
  placeholder = "Search by politician, company, ticker, committee, or industry",
}: {
  initialValue?: string;
  size?: "default" | "large";
  placeholder?: string;
}) {
  const router = useRouter();
  const [value, setValue] = useState(initialValue);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const q = value.trim();
    router.push(q ? `/search?q=${encodeURIComponent(q)}` : "/search");
  }

  return (
    <form onSubmit={handleSubmit} role="search" className="flex w-full items-stretch gap-2">
      <label htmlFor="site-search" className="sr-only">
        Search Capitol Trade Tracker
      </label>
      <input
        id="site-search"
        type="search"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder={placeholder}
        className={`w-full rounded-sm border border-paper-line bg-white text-ink placeholder:text-ink-faint focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent ${
          size === "large" ? "px-4 py-3.5 text-base" : "px-3.5 py-2.5 text-sm"
        }`}
      />
      <button
        type="submit"
        className={`shrink-0 rounded-sm bg-navy font-semibold text-white transition-colors hover:bg-navy-light ${
          size === "large" ? "px-6 py-3.5 text-base" : "px-4 py-2.5 text-sm"
        }`}
      >
        Search
      </button>
    </form>
  );
}
