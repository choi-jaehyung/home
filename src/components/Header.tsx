"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/articles", label: "Writings" },
  { href: "/photos", label: "Photo" },
  { href: "/works", label: "Works" },
];

export default function Header() {
  const pathname = usePathname();

  // 첫 화면은 표지 자체에 메뉴가 있음
  if (pathname === "/") return null;

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-50 bg-paper/90 backdrop-blur-sm border-b border-ink/15 text-ink">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-10 pt-4 sm:py-[18px] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-6">
        <div className="flex items-end justify-between">
          <Link href="/" aria-label="최재형의 자기애 가득한 공간, 첫 화면" className="flex flex-col font-bold tracking-[-0.05em] leading-[1.05] hover:opacity-90">
            <span className="text-[11px] sm:text-xs tracking-[-0.02em]">최재형의</span>
            <span className="text-[22px] sm:text-[26px] text-mast [text-shadow:0_1px_0_rgba(150,120,88,0.9),0_3px_8px_rgba(0,0,0,0.45)]">
              자기애 가득한 공간
            </span>
          </Link>
          <span className="sm:hidden text-[10px] font-bold tracking-[0.08em] pb-[3px]">roarion.me</span>
        </div>
        <nav aria-label="주요 메뉴" className="flex justify-between sm:justify-end sm:gap-7 text-xs font-bold tracking-[0.12em] uppercase">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`pt-3 pb-2.5 sm:py-1 border-b-2 transition-colors ${
                  active ? "text-accent border-accent" : "border-transparent hover:text-accent"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
