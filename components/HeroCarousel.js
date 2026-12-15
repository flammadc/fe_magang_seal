"use client";

import { useState } from "react";
import Link from "next/link";
import SafeImage from "./SafeImage";
import { ArrowUpRightIcon, CalendarIcon, ChevronLeftIcon, ChevronRightIcon } from "./Icons";
import { formatDateLong } from "@/lib/format";

export default function HeroCarousel({ items }) {
  const [index, setIndex] = useState(0);

  if (!items?.length) return null;

  const article = items[Math.min(index, items.length - 1)];
  const move = (step) => {
    setIndex((current) => (current + step + items.length) % items.length);
  };

  return (
    <section
      aria-label="Headline"
      aria-roledescription="carousel"
      className="container-page pb-14 pt-8 lg:pb-20 lg:pt-12"
    >
      <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14">
        <div key={article.id} className="animate-fade-in">
          <p className="text-[13px] font-medium text-muted">Headline</p>

          <h1 className="mt-4 text-[30px] font-bold leading-[1.3] tracking-[-0.025em] text-ink sm:text-[34px] lg:text-[40px]">
            <Link href={`/berita/${article.id}`} className="transition-colors hover:text-brand">
              {article.title}
            </Link>
          </h1>

          {article.summary ? (
            <p className="mt-5 line-clamp-3 max-w-[560px] text-sm leading-relaxed text-body">
              {article.summary}
            </p>
          ) : null}

          <div className="mt-6 flex items-center gap-2 text-sm text-muted">
            <CalendarIcon className="h-4 w-4" />
            <time dateTime={article.date}>{formatDateLong(article.date)}</time>
          </div>

          <Link
            href={`/berita/${article.id}`}
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
          >
            Baca Selengkapnya
            <ArrowUpRightIcon className="h-4 w-4" />
          </Link>
        </div>

        <Link
          href={`/berita/${article.id}`}
          className="relative block aspect-[17/10] overflow-hidden rounded-[20px] bg-line-soft"
          tabIndex={-1}
          aria-hidden="true"
        >
          <SafeImage
            src={article.image}
            alt={article.title}
            priority
            sizes="(min-width: 1024px) 640px, 100vw"
            className="object-cover transition-transform duration-500 hover:scale-[1.02]"
          />
        </Link>
      </div>

      <div className="mt-8 flex items-center justify-center gap-4 text-sm text-body">
        <button
          type="button"
          onClick={() => move(-1)}
          aria-label="Headline sebelumnya"
          className="grid h-9 w-9 place-items-center rounded-full text-muted transition-colors hover:bg-line-soft hover:text-brand"
        >
          <ChevronLeftIcon className="h-5 w-5" />
        </button>

        <p aria-live="polite" className="flex items-center gap-3 tabular-nums">
          <span className="font-medium text-ink">{index + 1}</span>
          <span className="text-muted">dari</span>
          <span>{items.length}</span>
        </p>

        <button
          type="button"
          onClick={() => move(1)}
          aria-label="Headline berikutnya"
          className="grid h-9 w-9 place-items-center rounded-full text-muted transition-colors hover:bg-line-soft hover:text-brand"
        >
          <ChevronRightIcon className="h-5 w-5" />
        </button>
      </div>
    </section>
  );
}
