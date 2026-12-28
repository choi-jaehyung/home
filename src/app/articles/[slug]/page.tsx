import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { formatDotDate, getPost, getPostsByLocale, isListedPost, renderMarkdown } from "@/lib/posts";
import LikeButton from "@/components/LikeButton";
import CommentSection from "@/components/CommentSection";

const DEFAULT_HERO_IMAGE =
  "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=1600&q=80&auto=format&fit=crop";

const FONT_MAP: Record<string, string> = {
  sans: "var(--font-geist-sans), system-ui, sans-serif",
  serif: "Georgia, Cambria, 'Times New Roman', serif",
  mono: "var(--font-geist-mono), monospace",
  "nanum-myeongjo": "var(--font-nanum-myeongjo), serif",
  "nanum-gothic": "var(--font-nanum-gothic), sans-serif",
  "line-seed": "var(--font-line-seed), sans-serif",
};

const FONT_SIZE_MAP: Record<string, string> = {
  sm: "0.875rem",
  base: "1rem",
  lg: "1.125rem",
  xl: "1.25rem",
};

const LINE_HEIGHT_MAP: Record<string, string> = {
  tight: "1.4",
  normal: "1.6",
  relaxed: "1.8",
  loose: "2.2",
};

const PARA_SPACING_MAP: Record<string, string> = {
  tight: "0.5rem",
  normal: "1rem",
  relaxed: "1.5rem",
  loose: "2rem",
};

function resolve(map: Record<string, string>, value: string | undefined, fallback: string): string {
  if (!value) return map[fallback];
  return map[value] ?? value;
}

function isExternalUrl(src: string): boolean {
  return src.startsWith("http://") || src.startsWith("https://");
}

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug: rawSlug } = await params;
  const slug = decodeURIComponent(rawSlug);
  const post = getPost(slug, "ko");
  if (!post) return {};
  const ogImage = post.image ?? "/profile.png";
  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      url: `https://www.roarion.me/articles/${slug}`,
      type: "article",
      publishedTime: post.date,
      images: [{ url: ogImage }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [ogImage],
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug: rawSlug } = await params;
  const slug = decodeURIComponent(rawSlug);
  const post = getPost(slug, "ko");
  if (!post) notFound();

  const contentHtml = await renderMarkdown(post.content);
  const heroImage = post.image || DEFAULT_HERO_IMAGE;
  const more = getPostsByLocale("ko")
    .filter((p) => isListedPost(p) && p.slug !== post.slug)
    .slice(0, 3);

  return (
    <div className="bg-paper text-ink">
      {/* Article Hero */}
      <section className="max-w-[1200px] mx-auto sm:px-10 sm:pt-14 sm:pb-[72px] flex flex-col-reverse sm:flex-row sm:flex-wrap gap-0 sm:gap-14 sm:items-end">
        <div className="px-5 sm:px-0 pt-[22px] sm:pt-0 pb-9 sm:pb-0 sm:flex-[1_1_420px] min-w-0 flex flex-col gap-3 sm:gap-[18px]">
          <Link href="/articles" className="self-start py-1.5 sm:py-0 sm:mb-6 text-xs sm:text-[13px] font-bold text-ink/75 hover:text-ink transition-colors">
            ← 글 목록
          </Link>
          {post.tags.length > 0 && (
            <span className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] sm:text-xs font-bold tracking-[0.18em] uppercase text-accent">
              {post.tags.map((tag) => (
                <Link key={tag} href={`/articles?tag=${encodeURIComponent(tag)}`} className="hover:underline underline-offset-4">
                  {tag}
                </Link>
              ))}
            </span>
          )}
          <h1 className="m-0 text-[40px] sm:text-[72px] font-bold tracking-[-0.05em] leading-[1.08] break-keep">{post.title}</h1>
          {post.description && <p className="m-0 text-[15px] sm:text-lg leading-[1.6] text-ink/80">{post.description}</p>}
          <div className="flex gap-[18px] items-center text-xs sm:text-[13px] text-ink/70">
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString("ko-KR", { year: "numeric", month: "long", day: "numeric" })}
            </time>
            <Link
              href={`/admin/upload?tab=edit&file=${encodeURIComponent(post.filename)}`}
              className="text-[11px] font-bold tracking-[0.12em] border border-ink/30 px-2 py-[3px] hover:border-ink/60 hover:text-ink transition-colors"
            >
              ADMIN
            </Link>
          </div>
        </div>
        <div className="relative w-full aspect-[4/3] sm:w-auto sm:flex-[999_1_520px] sm:max-h-[520px] min-w-0 overflow-hidden sm:shadow-[0_18px_40px_rgba(0,0,0,0.45)]">
          <Image
            src={heroImage}
            alt=""
            fill
            sizes="(max-width: 640px) 100vw, 680px"
            className="object-cover object-center"
            priority
            unoptimized={!!(post.image && isExternalUrl(post.image) && !post.image.includes("unsplash.com"))}
          />
        </div>
      </section>

      {/* Article Content */}
      <section className="border-t border-ink/15">
        <div className="max-w-[680px] mx-auto px-6 sm:px-10 pt-11 sm:pt-[88px] pb-9 sm:pb-[72px]">
          <article
            className="prose-article"
            style={{
              fontFamily: FONT_MAP[post.font || "line-seed"] ?? FONT_MAP["line-seed"],
              fontSize: FONT_SIZE_MAP[post.fontSize || "base"] ?? FONT_SIZE_MAP.base,
              lineHeight: resolve(LINE_HEIGHT_MAP, post.lineHeight, "relaxed"),
              ["--para-spacing" as string]: resolve(PARA_SPACING_MAP, post.paragraphSpacing, "normal"),
            }}
            dangerouslySetInnerHTML={{ __html: contentHtml }}
          />

          <div className="pt-10 sm:pt-12 flex justify-center">
            <LikeButton slug={slug} />
          </div>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-5 sm:px-10 pt-10 sm:pt-[72px] pb-10 sm:pb-24 flex flex-col sm:flex-row sm:flex-wrap gap-8 sm:gap-12 sm:items-start">
        <div className="sm:flex-[999_1_560px] min-w-0">
          <CommentSection slug={slug} />
        </div>
        {more.length > 0 && (
          <aside className="sm:flex-[1_1_300px] min-w-0 px-5 sm:px-6 py-5 sm:py-[22px] bg-panel border-t-[3px] border-accent flex flex-col gap-3.5 sm:gap-4">
            <span className="text-[11px] sm:text-xs font-bold tracking-[0.16em] text-accent">MORE</span>
            {more.map((p) => (
              <Link key={p.slug} href={`/articles/${p.slug}`} className="group flex flex-col gap-0.5">
                <span className="text-[11px] text-ink/70">{formatDotDate(p.date)}</span>
                <span className="text-base font-bold group-hover:underline underline-offset-4">{p.title}</span>
              </Link>
            ))}
            <div className="h-px bg-ink/30" />
            <Link href="/articles" className="py-1.5 sm:py-0 text-xs font-bold tracking-[0.08em] hover:underline underline-offset-4">
              전체 글 →
            </Link>
          </aside>
        )}
      </section>
    </div>
  );
}
