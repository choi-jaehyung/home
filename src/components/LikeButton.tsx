"use client";

import { useEffect, useState } from "react";

type Props = {
  slug: string;
};

export default function LikeButton({ slug }: Props) {
  const [count, setCount] = useState(0);
  const [liked, setLiked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    fetch(`/api/likes?slug=${slug}`)
      .then((r) => r.json())
      .then(({ count, liked }) => {
        setCount(count);
        setLiked(liked);
      })
      .catch(() => {});
  }, [slug]);

  const toggle = async () => {
    if (loading) return;
    setLoading(true);
    // Optimistic update
    setLiked((prev) => !prev);
    setCount((prev) => (liked ? prev - 1 : prev + 1));

    try {
      const res = await fetch("/api/likes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug }),
      });
      const data = await res.json();
      setCount(data.count);
      setLiked(data.liked);
    } catch {
      // Revert on error
      setLiked((prev) => !prev);
      setCount((prev) => (liked ? prev + 1 : prev - 1));
    } finally {
      setLoading(false);
    }
  };

  if (!mounted) return null;

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={loading}
      aria-pressed={liked}
      className={`group inline-flex items-center gap-2.5 min-h-12 px-6 rounded-full border text-[15px] font-bold transition-colors ${
        liked ? "border-accent text-accent" : "border-ink/35 text-ink hover:border-ink/60"
      }`}
    >
      <svg
        aria-hidden="true"
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill={liked ? "#f2a07b" : "none"}
        stroke="#f2a07b"
        strokeWidth="2"
        className={`transition-transform ${loading ? "scale-90" : liked ? "scale-110" : "group-hover:scale-110"}`}
      >
        <path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.2 3.1 4.5 6.8 4.5c2.1 0 3.6 1.2 4.2 2.4.6-1.2 2.1-2.4 4.2-2.4 3.7 0 5.9 3.7 4.4 7.2C19.5 16.4 12 21 12 21z" />
      </svg>
      {count > 0 && <span>{count}</span>}
      <span>{liked ? "좋아요 취소" : "좋아요"}</span>
    </button>
  );
}
