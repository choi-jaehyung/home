import Link from "next/link";
import type { Metadata } from "next";

const TITLE = "Works";
const SUBTITLE = "직접 만든 것들";

export const metadata: Metadata = {
  title: TITLE,
  description: SUBTITLE,
};

type Work = {
  slug: string;
  title: string;
  description: string;
  tags: string[];
  cta: string;
};

const works: Work[] = [
  {
    slug: "cross-poker",
    title: "Cross Poker",
    description: "5×5 보드에서 포커 족보를 단서로 숨겨진 카드를 맞히는 논리 추론 퍼즐",
    tags: ["puzzle", "game", "vibe_coding"],
    cta: "플레이하기 →",
  },
];

// Cross Poker 카드 그림 (빈칸은 숨겨진 카드)
const BOARD = ["A♠", "", "10♥", "", "K♦", "", "J♣", "", "9♠", "", "Q♥", "", "A♦", "", "8♣", "", "K♠", "", "10♦", "", "9♥", "", "J♦", "", "Q♣"];

function CrossPokerArt() {
  return (
    <span aria-hidden="true" className="w-full max-w-[280px] sm:max-w-[360px] grid grid-cols-5 gap-1.5 sm:gap-2">
      {BOARD.map((card, i) =>
        card ? (
          <span
            key={i}
            className={`aspect-[5/7] bg-ink flex items-center justify-center text-[13px] sm:text-[17px] font-bold shadow-[0_3px_8px_rgba(0,0,0,0.35)] ${
              /[♥♦]/.test(card) ? "text-[#b8432a]" : "text-paper"
            }`}
          >
            {card}
          </span>
        ) : (
          <span key={i} className="aspect-[5/7] border border-dashed border-mast/55 flex items-center justify-center text-[13px] sm:text-base text-mast/80">
            ?
          </span>
        )
      )}
    </span>
  );
}

export default function WorksPage() {
  return (
    <div className="bg-paper text-ink">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-10">
        <section className="pt-10 sm:pt-[72px] pb-7 sm:pb-12 flex flex-col gap-2.5 sm:gap-3.5">
          <span className="text-[11px] sm:text-xs font-bold tracking-[0.18em] text-accent">WORKS</span>
          <h1 className="m-0 text-[56px] sm:text-[88px] font-extralight tracking-[-0.04em] leading-none">{TITLE}</h1>
          <p className="m-0 text-sm sm:text-[17px] leading-normal">{SUBTITLE}</p>
        </section>

        <section aria-label="작업 목록" className="pb-10 sm:pb-24 flex flex-col gap-6">
          {works.map((work, i) => (
            <Link
              key={work.slug}
              href={`/works/${work.slug}`}
              className="group flex flex-col sm:flex-row sm:flex-wrap bg-panel border-t-[3px] border-accent"
            >
              <span className="sm:flex-[1_1_420px] min-w-0 p-6 sm:p-10 flex items-center justify-center bg-[#2f2114]">
                <CrossPokerArt />
              </span>
              <span className="sm:flex-[999_1_480px] min-w-0 px-5 sm:px-12 pt-[22px] sm:pt-11 pb-6 sm:pb-11 flex flex-col justify-end gap-2.5 sm:gap-3.5">
                <span className="text-[11px] sm:text-xs font-bold tracking-[0.18em] text-accent">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[34px] sm:text-[52px] font-bold tracking-[-0.04em] leading-[1.05]">{work.title}</span>
                <span className="max-w-[520px] text-sm sm:text-[17px] leading-[1.7] text-ink/80">{work.description}</span>
                <span className="flex flex-wrap gap-x-2.5 sm:gap-x-3 gap-y-0.5 text-[11px] sm:text-xs font-bold text-accent">
                  {work.tags.map((tag) => (
                    <span key={tag}>#{tag}</span>
                  ))}
                </span>
                <span className="mt-1.5 sm:mt-2.5 text-sm sm:text-[15px] font-bold group-hover:underline underline-offset-4">{work.cta}</span>
              </span>
            </Link>
          ))}
        </section>
      </div>
    </div>
  );
}
