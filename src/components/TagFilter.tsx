"use client";

import { useRouter, usePathname, useSearchParams } from "next/navigation";

type Props = {
  tags: string[];
  currentTag?: string;
};

export default function TagFilter({ tags, currentTag }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const setTag = (tag?: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (tag) {
      params.set("tag", tag);
    } else {
      params.delete("tag");
    }
    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname);
  };

  const item = (active: boolean) =>
    `shrink-0 pt-2 pb-1.5 sm:py-0 sm:pb-[3px] border-b-2 transition-colors ${
      active ? "text-accent border-accent" : "text-ink/75 border-transparent hover:text-ink"
    }`;

  return (
    <nav
      aria-label="태그"
      className="flex gap-[18px] sm:gap-x-[22px] sm:gap-y-2.5 overflow-x-auto sm:overflow-visible sm:flex-wrap whitespace-nowrap pb-2.5 sm:pb-[22px] text-[13px] sm:text-sm font-bold"
    >
      <button type="button" onClick={() => setTag(undefined)} aria-pressed={!currentTag} className={item(!currentTag)}>
        전체
      </button>
      {tags.map((tag) => (
        <button key={tag} type="button" onClick={() => setTag(tag)} aria-pressed={currentTag === tag} className={item(currentTag === tag)}>
          #{tag}
        </button>
      ))}
    </nav>
  );
}
