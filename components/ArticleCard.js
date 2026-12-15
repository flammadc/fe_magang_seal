import Link from "next/link";
import SafeImage from "./SafeImage";
import ArticleMeta from "./ArticleMeta";

export default function ArticleCard({ article, sizes }) {
  return (
    <Link href={`/berita/${article.id}`} className="group block">
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-line-soft">
        <SafeImage
          src={article.image}
          alt={article.title}
          sizes={sizes ?? "(min-width: 1024px) 300px, (min-width: 640px) 45vw, 90vw"}
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>

      <h3 className="mt-4 line-clamp-2 text-[17px] font-semibold leading-snug text-ink transition-colors group-hover:text-brand">
        {article.title}
      </h3>

      <div className="mt-3">
        <ArticleMeta article={article} />
      </div>
    </Link>
  );
}
