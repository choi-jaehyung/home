import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ABOUT, type Lang } from "./content";

const LANGS: { code: Lang; label: string; href: string }[] = [
  { code: "ko", label: "한국어", href: "/about" },
  { code: "en", label: "English", href: "/about/en" },
  { code: "ja", label: "日本語", href: "/about/ja" },
];

const PRESS_URL =
  "https://www.thebell.co.kr/front/newsview.asp?click=F&key=202308031505361280107523&lcode=00";
const LINKEDIN_URL = "https://www.linkedin.com/in/jaehyungchoi81";
const EMAIL = "roarion@gmail.com";

const NAME_SHADOW =
  "[text-shadow:0_1px_0_rgba(180,150,115,0.9),0_2px_0_rgba(150,120,88,0.9),0_3px_0_rgba(118,90,62,0.85),0_10px_24px_rgba(0,0,0,0.45)]";

export function aboutMetadata(lang: Lang): Metadata {
  const { title, description } = ABOUT[lang];
  const url = LANGS.find((l) => l.code === lang)!.href;
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: Object.fromEntries(LANGS.map((l) => [l.code, l.href])),
    },
    openGraph: { title, description, url, images: [{ url: "/profile.png", width: 400, height: 400 }] },
  };
}

function Label({ children, as: Tag = "span" }: { children: React.ReactNode; as?: "span" | "h2" }) {
  return <Tag className="m-0 text-[11px] sm:text-xs font-bold tracking-[0.18em] text-accent">{children}</Tag>;
}

function SectionHead({ label, children }: { label: string; children?: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 sm:gap-[18px] mb-6 sm:mb-8 flex-wrap">
      <Label as="h2">{label}</Label>
      <div className="flex-1 h-px bg-ink/20" />
      {children}
    </div>
  );
}

function LangNav({ lang, anchor = "" }: { lang: Lang; anchor?: string }) {
  return (
    <nav aria-label="Language" className="flex gap-3 sm:gap-4 text-xs sm:text-[13px] font-bold">
      {LANGS.map((l) => (
        <Link
          key={l.code}
          href={`${l.href}${anchor}`}
          lang={l.code}
          aria-current={l.code === lang ? "page" : undefined}
          className={l.code === lang ? "text-accent" : "text-ink/70 hover:text-ink"}
        >
          {l.label}
        </Link>
      ))}
    </nav>
  );
}

export default function AboutView({ lang }: { lang: Lang }) {
  const c = ABOUT[lang];

  return (
    <div lang={lang} className="bg-paper text-ink">
      {/* ── Hero ── */}
      <section className="max-w-[1200px] mx-auto sm:px-10 sm:pt-[72px] sm:pb-[72px] flex flex-col-reverse sm:flex-row sm:flex-wrap gap-0 sm:gap-14 items-stretch">
        <div className="px-5 sm:px-0 pt-5 sm:pt-0 pb-10 sm:pb-0 sm:flex-[999_1_560px] min-w-0 flex flex-col justify-end gap-3.5 sm:gap-[18px]">
          <div className="hidden sm:flex items-center justify-between gap-4">
            <Label>ABOUT</Label>
            <LangNav lang={lang} />
          </div>
          <h1 className="hidden sm:flex m-0 items-baseline flex-wrap gap-x-5 gap-y-1 font-bold tracking-[-0.05em] leading-none">
            <span className={`text-[112px] text-mast ${NAME_SHADOW}`}>{c.name}</span>
            <span className="text-[34px] font-extralight tracking-[-0.02em]">{c.altName}</span>
          </h1>
          <h1 className="sr-only sm:hidden">{c.name} {c.altName}</h1>
          <div className="sm:hidden">
            <LangNav lang={lang} />
          </div>
          <p className="m-0 sm:mt-1.5 text-[11px] sm:text-xs font-bold tracking-[0.16em] uppercase text-ink/70">CFO, Finance, Web3</p>
          <p className="m-0 text-[21px] sm:text-[26px] font-bold leading-[1.4] tracking-[-0.02em]">
            {c.careerLine[0]}
            <br />
            {c.careerLine[1]}
          </p>
          <p className="m-0 max-w-[640px] text-[15px] sm:text-[17px] leading-[1.8] text-ink/80">{c.intro}</p>
          <div className="flex gap-5 sm:gap-[22px] sm:mt-2.5 text-[13px] sm:text-sm font-bold">
            <a href="#career" className="py-2 sm:py-0 hover:underline underline-offset-4">{c.toCareer}</a>
            <a href="#contact" className="py-2 sm:py-0 hover:underline underline-offset-4">{c.toContact}</a>
          </div>
        </div>
        <div className="relative h-[460px] sm:h-auto sm:min-h-[520px] sm:flex-[1_1_340px] min-w-0 overflow-hidden sm:shadow-[0_18px_40px_rgba(0,0,0,0.45)]">
          <Image
            src="/images/cover/study.webp"
            alt={c.photoAlt}
            fill
            priority
            sizes="(max-width: 640px) 100vw, 420px"
            className="object-cover object-[52%_20%] sm:object-[52%_18%]"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(28,20,12,0)_45%,rgba(28,20,12,0.85)_85%,#1c140c_100%)] sm:bg-[linear-gradient(180deg,rgba(18,12,6,0)_55%,rgba(18,12,6,0.7)_100%)]" />
          <div className="sm:hidden absolute left-5 right-5 bottom-[18px] flex flex-col gap-1.5">
            <Label>ABOUT</Label>
            <p className="m-0 flex flex-wrap items-baseline gap-x-3 gap-y-1 font-bold tracking-[-0.05em] leading-none" aria-hidden="true">
              <span className={`text-[72px] text-mast ${NAME_SHADOW}`}>{c.name}</span>
              <span className="text-[22px] font-extralight tracking-[-0.02em]">{c.altName}</span>
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-[1200px] mx-auto px-5 sm:px-10">
        {/* ── At a glance ── */}
        <section aria-label={c.glanceLabel} className="pb-11 sm:pb-[88px]">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-x-[18px] gap-y-5 sm:gap-8">
            {c.glance.map((g) => (
              <div key={g.label} className="flex flex-col gap-1.5 sm:gap-2.5 pt-3.5 sm:pt-[22px] border-t border-ink/20">
                <span className="flex items-baseline gap-1">
                  <span className="text-[36px] sm:text-[52px] font-extralight tracking-[-0.04em] leading-none">{g.num}</span>
                  {g.unit && <span className="text-[13px] sm:text-base font-bold text-accent">{g.unit}</span>}
                </span>
                <span className="text-xs sm:text-sm text-ink/80">{g.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── Highlights + Press ── */}
        <section className="pb-11 sm:pb-[88px]">
          <SectionHead label="HIGHLIGHTS" />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 sm:gap-6">
            {c.highlights.map((h, i) => (
              <div key={h.title} className="flex flex-col gap-2 sm:gap-2.5 px-[18px] sm:px-[26px] pt-[18px] sm:pt-6 pb-5 sm:pb-[26px] bg-panel border-t-[3px] border-accent">
                <span className="text-[11px] sm:text-xs font-bold text-accent">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-lg sm:text-[21px] font-bold tracking-[-0.02em]">{h.title}</span>
                <span className="text-[13px] sm:text-[15px] leading-[1.7] text-ink/80">{h.desc}</span>
              </div>
            ))}
            <a
              href={PRESS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-2 sm:gap-2.5 px-[18px] sm:px-[26px] pt-[18px] sm:pt-6 pb-5 sm:pb-[26px] border border-ink/25 hover:border-ink/50 transition-colors"
            >
              <Label>PRESS</Label>
              <span className="text-xs sm:text-[13px] text-ink/70">{c.press.source}</span>
              <span className="text-[17px] sm:text-xl font-bold leading-[1.4] tracking-[-0.02em]">{c.press.title}</span>
              <span className="mt-auto text-[13px] sm:text-sm font-bold group-hover:underline underline-offset-4">{c.press.cta}</span>
            </a>
          </div>
        </section>

        {/* ── Expertise ── */}
        <section className="pb-11 sm:pb-[88px]">
          <SectionHead label="EXPERTISE" />
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-[18px] gap-y-6 sm:gap-9">
            {c.expertise.map((e, i) => (
              <div key={e.title} className="flex flex-col gap-1.5 sm:gap-2">
                <span className="text-[11px] sm:text-xs font-bold text-accent">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-base sm:text-[19px] font-bold">{e.title}</span>
                <span className="text-xs sm:text-sm leading-[1.6] text-ink/70">{e.desc}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── Career ── */}
        <section id="career" className="pb-11 sm:pb-[88px] scroll-mt-28">
          <SectionHead label="CAREER">
            <LangNav lang={lang} anchor="#career" />
          </SectionHead>
          <div className="flex flex-col gap-11 sm:gap-16">
            {c.careers.map((job) => (
              <article key={`${job.year}-${job.company}`} className="flex flex-col sm:grid sm:grid-cols-[220px_minmax(0,1fr)] gap-3.5 sm:gap-10">
                <div className="flex sm:flex-col items-baseline sm:items-start gap-2.5 sm:gap-2">
                  <span className="text-[32px] sm:text-[44px] font-extralight tracking-[-0.03em] leading-none">{job.year}</span>
                  <span className="text-[13px] sm:text-sm text-ink/70">{job.until}</span>
                  {job.current && (
                    <span className="sm:mt-1.5 text-[10px] sm:text-[11px] font-bold tracking-[0.12em] text-paper bg-accent px-2 py-1">
                      {c.currentLabel}
                    </span>
                  )}
                </div>
                <div className="flex flex-col gap-3.5 sm:gap-[22px] min-w-0">
                  <div className="flex flex-col gap-1 sm:gap-1.5">
                    <h3 className="m-0 text-2xl sm:text-[32px] font-bold tracking-[-0.02em]">{job.company}</h3>
                    <span className="text-sm sm:text-[15px] font-bold text-accent">{job.role}</span>
                    {job.location && <span className="text-xs sm:text-sm text-ink/60">{job.location}</span>}
                  </div>
                  {job.intro && <p className="m-0 max-w-[760px] text-[13px] sm:text-[15px] leading-[1.75] text-ink/80">{job.intro}</p>}
                  {job.projects.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-9 gap-y-5 sm:gap-y-7">
                      {job.projects.map((p) => (
                        <div key={p.name} className="flex flex-col gap-2.5 sm:gap-3 pt-3.5 sm:pt-[18px] border-t border-ink/20">
                          <div className="flex gap-2 sm:gap-2.5 items-baseline flex-wrap">
                            <span className="text-base sm:text-lg font-bold">{p.name}</span>
                            {p.sub && <span className="text-xs sm:text-[13px] text-ink/60">{p.sub}</span>}
                            <span className="text-[11px] sm:text-xs text-ink/60">{p.period}</span>
                            {p.note && <span className="text-[10px] sm:text-[11px] font-bold text-accent border border-accent px-1.5 py-px">{p.note}</span>}
                          </div>
                          <ul className="m-0 p-0 list-none flex flex-col gap-1.5 sm:gap-2">
                            {p.items.map((item) => (
                              <li key={item.text} className="flex gap-2 sm:gap-2.5 text-[13px] sm:text-sm leading-[1.65] text-ink/80">
                                <span aria-hidden="true" className="shrink-0 w-[7px] sm:w-2 h-px mt-2.5 sm:mt-[11px] bg-accent" />
                                <span>
                                  {item.text}
                                  {item.link && (
                                    <>
                                      {" "}
                                      <a href={item.link} target="_blank" rel="noopener noreferrer" className="font-bold text-accent hover:underline underline-offset-2">
                                        {c.articleLabel}
                                      </a>
                                    </>
                                  )}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ── Education + Languages ── */}
        <section className="pb-11 sm:pb-[88px] grid grid-cols-1 sm:grid-cols-2 gap-9 sm:gap-14">
          <div>
            <h2 className="m-0 mb-3 sm:mb-[18px] text-[11px] sm:text-xs font-bold tracking-[0.18em] text-accent">EDUCATION</h2>
            {c.education.map((e) => (
              <div key={e.school} className="grid grid-cols-[64px_minmax(0,1fr)] sm:grid-cols-[80px_minmax(0,1fr)] gap-3 sm:gap-4 py-3.5 sm:py-4 border-t border-ink/20">
                <span className="text-[13px] sm:text-sm text-ink/60">{e.year}</span>
                <span className="flex flex-col gap-1">
                  <span className="text-base sm:text-lg font-bold">{e.school}</span>
                  <span className="text-[13px] sm:text-sm leading-[1.6] text-ink/80">{e.desc}</span>
                </span>
              </div>
            ))}
            <div className="grid grid-cols-[64px_minmax(0,1fr)] sm:grid-cols-[80px_minmax(0,1fr)] gap-3 sm:gap-4 py-3.5 sm:py-4 border-t border-ink/20">
              <span className="text-[13px] sm:text-sm text-ink/60">{c.certLabel}</span>
              <span className="text-[15px] sm:text-base font-bold">{c.cert}</span>
            </div>
          </div>
          <div>
            <h2 className="m-0 mb-3 sm:mb-[18px] text-[11px] sm:text-xs font-bold tracking-[0.18em] text-accent">LANGUAGES</h2>
            {c.languages.map((l) => (
              <div key={l.name} className="grid grid-cols-[64px_minmax(0,1fr)] sm:grid-cols-[80px_minmax(0,1fr)] gap-3 sm:gap-4 py-3.5 sm:py-4 border-t border-ink/20">
                <span className="text-[13px] sm:text-base sm:font-bold">{l.name}</span>
                <span className="text-[13px] sm:text-sm leading-[1.6] text-ink/80">{l.level}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── Contact ── */}
        <section id="contact" className="pt-9 sm:pt-14 pb-12 sm:pb-24 border-t border-ink/20 flex flex-col sm:flex-row sm:flex-wrap sm:justify-between sm:items-end gap-3 sm:gap-8 scroll-mt-28">
          <div className="flex flex-col gap-3 sm:gap-3.5">
            <Label>CONTACT</Label>
            <a href={`mailto:${EMAIL}`} className="text-[30px] sm:text-[52px] font-extralight tracking-[-0.035em] leading-[1.05] hover:text-accent transition-colors break-all">
              {EMAIL}
            </a>
          </div>
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="text-base sm:text-xl font-bold py-2 sm:py-0 hover:underline underline-offset-4">
            LinkedIn ↗
          </a>
        </section>
      </div>
    </div>
  );
}
