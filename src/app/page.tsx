import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { getPostsByLocale } from "@/lib/posts";
import { createServerSupabaseClient } from "@/lib/supabase-server";
import styles from "./Cover.module.css";

type Photo = {
  id: string;
  url: string;
  caption: string | null;
};

const TITLE = "최재형 Jaehyung Choi — CFO, Finance, Web3";
const DESCRIPTION = "삼성전자·네이버·LINE에 걸쳐 20여년 간 재무와 경영을 다뤄왔습니다.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, url: "https://roarion.me" },
};

// 삭제 예정이라 표지에 올리지 않는 글
const HIDDEN_ON_COVER = "권한과 책임";

function formatDate(date: string): string {
  return new Date(date).toISOString().slice(0, 10).replaceAll("-", ".");
}

async function getRecentPhotos(): Promise<Photo[]> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) return [];
  const { data } = await supabase
    .from("photos")
    .select("id, url, caption")
    .order("taken_at", { ascending: false, nullsFirst: false })
    .order("created_at", { ascending: false })
    .limit(3);
  return data ?? [];
}

export default async function HomePage() {
  const posts = getPostsByLocale("ko")
    .filter((post) => post.slug.normalize("NFC") !== HIDDEN_ON_COVER)
    .slice(0, 4);
  const photos = await getRecentPhotos();
  const latest = posts[0];

  return (
    <div className={styles.cover}>
      <Image
        src="/images/cover/study.webp"
        alt="책장이 벽을 채운 서재에서 책상에 기대 선 최재형"
        width={2688}
        height={1512}
        unoptimized
        preload
        decoding="sync"
        className={`${styles.photo} ${styles.background}`}
      />
      <div aria-hidden="true" className={styles.topScrim} />

      <h1 className={styles.mast}>
        <span className={styles.mastInner}>
          <span className={styles.mastSmall}>최재형의 </span>
          <span className={styles.mastLarge}>자기애 가득한 공간</span>
        </span>
      </h1>

      <Image
        src="/images/cover/person.webp"
        alt=""
        width={2688}
        height={1512}
        unoptimized
        preload
        decoding="sync"
        className={`${styles.photo} ${styles.person}`}
      />
      <div aria-hidden="true" className={styles.bottomScrim} />

      <div className={styles.top}>
        <nav aria-label="주요 메뉴" className={styles.nav}>
          <Link href="/about">About</Link>
          <Link href="/articles">Writings</Link>
          <Link href="/photos">Photo</Link>
          <Link href="/works">Works</Link>
        </nav>
        <span className={styles.domain}>roarion.me</span>
      </div>

      <div className={styles.left}>
        <section className={styles.theme}>
          <span className={styles.label}>THEME</span>
          <Link href="/articles" className={styles.headline}>
            Thinking out loud
            <br />
            in writing.
          </Link>
          <p className={styles.sub}>Whatever I happen to be thinking about, written down.</p>
          <div className={styles.more}>
            <Link href="/about">
              <span className={styles.desktopOnly}>최재형에 대해 더 알아보기 →</span>
              <span className={styles.mobileOnly}>최재형 더 알아보기 →</span>
            </Link>
            <Link href="/articles" className={styles.mobileOnly}>
              전체 글 →
            </Link>
          </div>
        </section>

        {photos.length > 0 && (
          <section className={styles.photos}>
            <Link href="/photos" className={styles.label}>
              PHOTO
            </Link>
            <div className={styles.thumbs}>
              {photos.map((photo) => (
                <Link key={photo.id} href="/photos" className={styles.thumb}>
                  <Image src={photo.url} alt={photo.caption || "최근 사진"} fill sizes="140px" />
                </Link>
              ))}
            </div>
          </section>
        )}

        <div className={styles.mobileFoot}>
          {latest && (
            <Link href={`/articles/${latest.slug}`}>
              <span className={styles.meta}>{formatDate(latest.date)}</span>
              {latest.title}
            </Link>
          )}
          <Link href="/about#career" className={styles.career}>
            <span className={styles.metaCaps}>Career</span>
            재무전문가 21년, 제조업에서 IT 그리고 금융업까지
          </Link>
        </div>
      </div>

      <section className={styles.contents}>
        <h2 className={styles.label}>Contents</h2>
        <div className={styles.list}>
          <Link href="/about#career">
            <span className={styles.metaCaps}>Career</span>
            <span className={styles.careerText}>
              재무전문가 21년,
              <br />
              제조업에서 IT 그리고 금융업까지
            </span>
          </Link>
          <div className={styles.rule} />
          {posts.map((post) => (
            <Link key={post.slug} href={`/articles/${post.slug}`}>
              <span className={styles.meta}>{formatDate(post.date)}</span>
              <span className={styles.postTitle}>{post.title}</span>
            </Link>
          ))}
        </div>
        <div className={styles.rule} />
        <div className={styles.links}>
          <Link href="/photos">Photo</Link>
          <Link href="/works">Works</Link>
          <Link href="/articles">전체 글 →</Link>
        </div>
      </section>
    </div>
  );
}
