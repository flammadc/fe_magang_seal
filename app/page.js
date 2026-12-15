import { Suspense } from "react";
import Link from "next/link";
import { io } from "next/cache";
import HeroCarousel from "@/components/HeroCarousel";
import PopularStories from "@/components/PopularStories";
import Recommendations from "@/components/Recommendations";
import AdCarousel from "@/components/AdCarousel";
import { getArticles, pickHeadlines, pickPopular } from "@/lib/news";

export const maxDuration = 30;

function HeadlineFallback() {
  return (
    <section className="container-page pb-14 pt-8 lg:pb-20 lg:pt-12">
      <p className="text-[13px] font-medium text-muted">Headline</p>
      <h1 className="mt-4 text-[30px] font-bold leading-[1.3] tracking-[-0.025em] text-ink sm:text-[34px] lg:text-[40px]">
        Berita belum tersedia
      </h1>
      <p className="mt-5 max-w-xl text-sm leading-relaxed text-body">
        Kami belum bisa memuat berita saat ini. Silakan muat ulang halaman
        beberapa saat lagi.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
      >
        Muat ulang
      </Link>
    </section>
  );
}

function HeadlineSkeleton() {
  return (
    <section
      aria-busy="true"
      aria-label="Memuat headline"
      className="container-page pb-14 pt-8 lg:pb-20 lg:pt-12"
    >
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14">
        <div>
          <div className="h-3.5 w-16 animate-pulse rounded bg-line-soft" />
          <div className="mt-5 h-9 w-full animate-pulse rounded bg-line-soft" />
          <div className="mt-2.5 h-9 w-10/12 animate-pulse rounded bg-line-soft" />
          <div className="mt-5 h-4 w-11/12 animate-pulse rounded bg-line-soft" />
          <div className="mt-2 h-4 w-8/12 animate-pulse rounded bg-line-soft" />
          <div className="mt-6 h-4 w-40 animate-pulse rounded bg-line-soft" />
        </div>
        <div className="aspect-[17/10] animate-pulse rounded-[20px] bg-line-soft" />
      </div>
      <div className="mt-8 flex justify-center gap-4">
        <div className="h-9 w-9 animate-pulse rounded-full bg-line-soft" />
        <div className="h-9 w-24 animate-pulse rounded bg-line-soft" />
        <div className="h-9 w-9 animate-pulse rounded-full bg-line-soft" />
      </div>
    </section>
  );
}

function PopularSkeleton() {
  return (
    <section
      aria-busy="true"
      aria-label="Memuat berita terpopuler"
      className="container-page mt-4 lg:mt-0"
    >
      <div className="h-7 w-56 animate-pulse rounded bg-line-soft" />
      <div className="mt-8 grid gap-6 md:grid-cols-3 md:gap-0">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className={`flex gap-5 ${index > 0 ? "md:border-l md:border-line-soft md:pl-6" : ""}`}
          >
            <div className="h-[117px] w-[168px] shrink-0 animate-pulse rounded-lg bg-line-soft" />
            <div className="flex-1">
              <div className="h-4 w-full animate-pulse rounded bg-line-soft" />
              <div className="mt-2 h-4 w-9/12 animate-pulse rounded bg-line-soft" />
              <div className="mt-4 h-3 w-1/2 animate-pulse rounded bg-line-soft" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function RecommendationsSkeleton() {
  return (
    <section
      aria-busy="true"
      aria-label="Memuat rekomendasi"
      className="container-page mt-16 lg:mt-24"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="h-7 w-64 animate-pulse rounded bg-line-soft" />
        <div className="h-11 w-full animate-pulse rounded-lg bg-line-soft lg:w-[367px]" />
      </div>

      <div className="mt-9 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index}>
            <div className="aspect-[4/3] animate-pulse rounded-xl bg-line-soft" />
            <div className="mt-4 h-4 w-11/12 animate-pulse rounded bg-line-soft" />
            <div className="mt-2 h-4 w-2/3 animate-pulse rounded bg-line-soft" />
            <div className="mt-4 h-3 w-1/3 animate-pulse rounded bg-line-soft" />
          </div>
        ))}
      </div>
    </section>
  );
}

async function Headlines() {
  await io();
  const articles = await getArticles();
  const headlines = pickHeadlines(articles);

  if (!headlines.length) return <HeadlineFallback />;
  return <HeroCarousel items={headlines} />;
}

async function Popular() {
  await io();
  const articles = await getArticles();
  const headlines = pickHeadlines(articles);
  const popular = pickPopular(
    articles,
    3,
    headlines.map((article) => article.id)
  );

  return <PopularStories items={popular} />;
}

export default function HomePage({ searchParams }) {
  return (
    <>
      <Suspense fallback={<HeadlineSkeleton />}>
        <Headlines />
      </Suspense>

      <Suspense fallback={<PopularSkeleton />}>
        <Popular />
      </Suspense>

      <Suspense fallback={<RecommendationsSkeleton />}>
        <Recommendations searchParams={searchParams} />
      </Suspense>

      <AdCarousel />
    </>
  );
}
