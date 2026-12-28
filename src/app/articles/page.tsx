import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import type { Metadata } from "next";
import { formatDotDate, getPostsByLocale, isListedPost, type Post } from "@/lib/posts";
import TagFilter from "@/components/TagFilter";

type Props = {
  searchParams: Promise<{ tag?: string }>;
};

const TITLE = "글";
const DESCRIPTION = "최재형의 글 모음. 생각과 독서, 그리고 금융과 Web3에 관한 기록";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, url: "https://www.roarion.me/articles" },
};

function isExternal(src: string) {
  return src.startsWith("http://") || src.startsWith("https://");
}

function Thumb({ post, className }: { post: Post; className: string }) {
  if (post.image) {
    return (
      <span className={`relative block overflow-hidden shadow-[0_6px_18px_rgba(0,0,0,0.35)] ${className}`}>
        <Image src={post.image} alt="" fill sizes="(max-width: 640px) 92px, 180px" className="object-cover" unoptimized={isExternal(post.image)} />
      </span>
    );
  }
  return (
    <span aria-hidden="true" className={`flex items-center justify-center bg-panel border-t-2 sm:border-t-[3px] border-accent text-mast font-extralight text-[15px] sm:text-[28px] ${className}`}>
      {post.title.slice(0, 1)}
    </span>
  );
}

export default async function ArticlesPage({ searchParams }: Props) {
  const { tag } = await searchParams;

  const posts = getPostsByLocale("ko").filter(isListedPost);
  const tags = Array.from(new Set(posts.flatMap((p) => p.tags)));
  const featured = tag ? undefined : posts.find((p) => p.image) ?? posts[0];
  const filtered = (tag ? posts.filter((p) => p.tags.includes(tag)) : posts).filter((p) => p !== featured);

  return (
    <div className="bg-paper text-ink">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-10">
        <section className="pt-10 sm:pt-[72px] pb-7 sm:pb-12 flex flex-col sm:flex-row sm:flex-wrap sm:justify-between sm:items-end gap-2.5 sm:gap-6">
          <div className="flex flex-col gap-2.5 sm:gap-3.5">
            <span className="text-[11px] sm:text-xs font-bold tracking-[0.18em] text-accent">WRITINGS</span>
            <h1 className="m-0 text-[56px] sm:text-[88px] font-extralight tracking-[-0.04em] leading-none">Writings</h1>
            <p className="m-0 text-sm sm:text-[17px] leading-normal">Whatever I happen to be thinking about, written down.</p>
          </div>
          <div className="flex gap-4 items-center text-xs sm:text-[13px] text-ink/70">
            <span>{posts.length}편의 글</span>
            <Link href="/admin/upload" className="text-[11px] font-bold tracking-[0.12em] border border-ink/30 px-2 py-[3px] hover:border-ink/60 hover:text-ink transition-colors">
              ADMIN
            </Link>
          </div>
        </section>

        {featured && (
          <Link
            href={`/articles/${featured.slug}`}
            className="group flex flex-col sm:flex-row sm:flex-wrap mb-9 sm:mb-16 bg-panel border-t-[3px] border-accent"
          >
            <span className="relative block aspect-[4/3] sm:aspect-auto sm:flex-[999_1_560px] sm:min-h-[420px] min-w-0 overflow-hidden">
              {featured.image ? (
                <Image
                  src={featured.image}
                  alt=""
                  fill
                  priority
                  sizes="(max-width: 640px) 100vw, 720px"
                  className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
                  unoptimized={isExternal(featured.image)}
                />
              ) : (
                <span className="absolute inset-0 bg-[#2f2114]" />
              )}
            </span>
            <span className="sm:flex-[1_1_380px] min-w-0 px-5 sm:px-10 pt-5 sm:pt-10 pb-[22px] sm:pb-11 flex flex-col justify-end gap-2 sm:gap-3.5">
              <span className="text-[11px] sm:text-xs font-bold tracking-[0.18em] text-accent">LATEST</span>
              <span className="text-xs sm:text-[13px] text-ink/70">{formatDotDate(featured.date)}</span>
              <span className="text-[34px] sm:text-5xl font-bold tracking-[-0.04em] leading-[1.1]">{featured.title}</span>
              {featured.description && <span className="text-sm sm:text-base leading-[1.7] text-ink/80">{featured.description}</span>}
              {featured.tags.length > 0 && (
                <span className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] sm:text-xs font-bold text-accent">
                  {featured.tags.map((t) => (
                    <span key={t}>#{t}</span>
                  ))}
                </span>
              )}
              <span className="hidden sm:inline mt-2 text-sm font-bold group-hover:underline underline-offset-4">읽기 →</span>
            </span>
          </Link>
        )}

        <section aria-label="글 목록" className="pb-10 sm:pb-24">
          <Suspense>
            <TagFilter tags={tags} currentTag={tag} />
          </Suspense>

          {filtered.length === 0 ? (
            <p className="py-16 text-center text-sm text-ink/60 border-t border-ink/15">해당 태그의 글이 없습니다.</p>
          ) : (
            <div className="flex flex-col">
              {filtered.map((post) => (
                <Link
                  key={post.slug}
                  href={`/articles/${post.slug}`}
                  className="group flex gap-3.5 sm:grid sm:grid-cols-[150px_minmax(0,1fr)_180px] sm:gap-9 sm:items-start py-5 sm:py-7 border-t border-ink/15"
                >
                  <span className="hidden sm:block text-[13px] font-bold tracking-[0.04em] text-ink/70 pt-1.5">{formatDotDate(post.date)}</span>
                  <span className="flex-1 min-w-0 flex flex-col gap-1.5 sm:gap-2.5">
                    <span className="sm:hidden text-[11px] font-bold text-ink/70">{formatDotDate(post.date)}</span>
                    <span className="text-lg sm:text-[26px] font-bold tracking-[-0.02em] leading-[1.35] sm:leading-[1.3] group-hover:text-accent transition-colors">
                      {post.title}
                    </span>
                    {post.description && <span className="text-[13px] sm:text-[15px] leading-[1.6] text-ink/70">{post.description}</span>}
                    {post.tags.length > 0 && (
                      <span className="flex flex-wrap gap-x-2.5 sm:gap-x-3 gap-y-0.5 text-[11px] sm:text-xs font-bold text-accent">
                        {post.tags.map((t) => (
                          <span key={t}>#{t}</span>
                        ))}
                      </span>
                    )}
                  </span>
                  <Thumb post={post} className="w-[92px] h-[69px] sm:w-full sm:h-auto sm:aspect-[4/3] shrink-0" />
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
