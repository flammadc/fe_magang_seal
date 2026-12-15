import Link from "next/link";
import SectionHeading from "./SectionHeading";
import SafeImage from "./SafeImage";
import ArticleMeta from "./ArticleMeta";

function StoryItem({ article, index, divider }) {
  return (
    <Link
      href={`/berita/${article.id}`}
      className={`group flex gap-4 md:gap-5 ${divider ? "md:border-l md:border-line-soft md:pl-6" : ""}`}
    >
      <div className="relative w-[120px] shrink-0 sm:w-[150px] md:w-[168px]">
        <div className="relative aspect-[7/5] overflow-hidden rounded-lg bg-line-soft">
          <SafeImage
            src={article.image}
            alt={article.title}
            sizes="(min-width: 768px) 168px, 120px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        </div>
        <span className="absolute -left-2 -top-2 z-10 grid h-8 w-8 place-items-center rounded-full bg-navy text-sm font-semibold text-white">
          {index + 1}
        </span>
      </div>

      <div className="flex min-w-0 flex-col py-0.5">
        <h3 className="line-clamp-3 text-[15px] font-semibold leading-snug text-ink transition-colors group-hover:text-brand">
          {article.title}
        </h3>
        <div className="mt-auto pt-3">
          <ArticleMeta article={article} />
        </div>
      </div>
    </Link>
  );
}

function SidebarItem({ article, index, last }) {
  return (
    <Link
      href={`/berita/${article.id}`}
      className={`group flex gap-5 ${last ? "pb-0" : "border-b border-line-soft pb-6"} ${
        index === 0 ? "pt-0" : "pt-6"
      }`}
    >
      <div className="relative w-[132px] shrink-0">
        <div className="relative aspect-square overflow-hidden rounded-lg bg-line-soft">
          <SafeImage
            src={article.image}
            alt={article.title}
            sizes="132px"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        </div>
        <span className="absolute -left-2 -top-2 z-10 grid h-9 w-9 place-items-center rounded-full bg-navy text-sm font-semibold text-white">
          {index + 1}
        </span>
      </div>

      <div className="min-w-0 flex-1 py-0.5">
        <h3 className="line-clamp-3 text-sm font-semibold leading-snug text-ink transition-colors group-hover:text-brand">
          {article.title}
        </h3>
        <div className="mt-3">
          <ArticleMeta article={article} />
        </div>
      </div>
    </Link>
  );
}

export default function PopularStories({
  items,
  variant = "home",
  className = "",
}) {
  if (!items?.length) return null;

  if (variant === "sidebar") {
    return (
      <aside className={className} aria-label="Berita Terpopuler">
        <SectionHeading title="Berita Terpopuler" compact />
        <div className="mt-6 flex flex-col">
          {items.map((article, index) => (
            <SidebarItem
              key={article.id}
              article={article}
              index={index}
              last={index === items.length - 1}
            />
          ))}
        </div>
      </aside>
    );
  }

  return (
    <section className={`container-page ${className}`} aria-labelledby="berita-terpopuler">
      <SectionHeading id="berita-terpopuler" title="Berita Terpopuler" />
      <div className="mt-8 grid gap-6 md:grid-cols-3 md:gap-0">
        {items.map((article, index) => (
          <StoryItem
            key={article.id}
            article={article}
            index={index}
            divider={index > 0}
          />
        ))}
      </div>
    </section>
  );
}
