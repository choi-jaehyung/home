"use client";

import { usePathname } from "next/navigation";

export default function Footer() {
  const pathname = usePathname();
  const year = new Date().getFullYear();

  if (pathname === "/") return null;

  return (
    <footer className="border-t border-ink/15 bg-paper">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-10 py-6 sm:py-[26px] flex justify-between gap-4 flex-wrap text-[11px] sm:text-xs font-bold tracking-[0.08em] text-ink/60">
        <span>roarion.me</span>
        <span>© {year} Jaehyung Choi</span>
      </div>
    </footer>
  );
}
