import { createServerSupabaseClient } from "@/lib/supabase-server";
import type { Metadata } from "next";
import Link from "next/link";
import PhotoGrid from "./PhotoGrid";

type Photo = {
  id: string;
  url: string;
  caption: string | null;
  taken_at: string | null;
};

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "Photo",
    description: "Photo",
  };
}

export default async function PhotosPage() {
  const supabase = await createServerSupabaseClient();

  const { data: photos } = supabase
    ? await supabase
        .from("photos")
        .select("id, url, caption, taken_at")
        .order("taken_at", { ascending: false, nullsFirst: false })
        .order("created_at", { ascending: false })
    : { data: [] as Photo[] };

  return (
    <div className="bg-paper text-ink">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-10">
        <section className="pt-10 sm:pt-[72px] pb-7 sm:pb-12 flex flex-col sm:flex-row sm:flex-wrap sm:justify-between sm:items-end gap-2.5 sm:gap-6">
          <div className="flex flex-col gap-2.5 sm:gap-3.5">
            <span className="text-[11px] sm:text-xs font-bold tracking-[0.18em] text-accent">PHOTO</span>
            <h1 className="m-0 text-[56px] sm:text-[88px] font-extralight tracking-[-0.04em] leading-none">Photo</h1>
          </div>
          <div className="flex gap-4 items-center text-xs sm:text-[13px] text-ink/70">
            <span>{(photos || []).length}장의 사진</span>
            <Link href="/admin/photos" className="text-[11px] font-bold tracking-[0.12em] border border-ink/30 px-2 py-[3px] hover:border-ink/60 hover:text-ink transition-colors">
              ADMIN
            </Link>
          </div>
        </section>

        <section aria-label="사진" className="pb-10 sm:pb-24">
          {!photos || photos.length === 0 ? (
            <p className="m-0 py-16 text-sm text-ink/60 border-t border-ink/15">아직 업로드된 사진이 없습니다.</p>
          ) : (
            <PhotoGrid photos={photos as Photo[]} />
          )}
        </section>
      </div>
    </div>
  );
}
