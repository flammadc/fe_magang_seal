import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleMeta from "@/components/ArticleMeta";
import CommentSection from "@/components/CommentSection";
import PopularStories from "@/components/PopularStories";
import SafeImage from "@/components/SafeImage";
import SectionHeading from "@/components/SectionHeading";
import { ArrowUpRightIcon, ChevronRightIcon, HomeIcon } from "@/components/Icons";
import { getArticles, pickPopular, pickRelated } from "@/lib/news";

export const instant = false;
export const maxDuration = 30;

export async function generateMetadata({ params }) {
  const { id } = await params;
  const articles = await getArticles();
  const article = articles.find((item) => item.id === id);

  if (!article) {
    return {
      title: "Berita tidak ditemukan",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: article.title,
    description: article.summary || `Berita ${article.categoryLabel} dari ${article.source}.`,
    openGraph: {
      type: "article",
      title: article.title,
      description: article.summary,
      publishedTime: article.date,
      images: article.image ? [article.image] : [],
    },
  };
}

function Breadcrumb({ article }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-muted">
      <Link href="/" className="inline-flex items-center gap-2 transition-colors hover:text-brand">
        <HomeIcon className="h-4 w-4" />
        <span>Beranda</span>
      </Link>
      <ChevronRightIcon className="h-3.5 w-3.5 text-[#BDBDBD]" />
      <Link
        href={`/?kategori=${article.category}#rekomendasi`}
        className="transition-colors hover:text-brand"
      >
        {article.categoryLabel}
      </Link>
      <ChevronRightIcon className="h-3.5 w-3.5 text-[#BDBDBD]" />
      <span className="text-[#6F6F6F]">Detail</span>
    </nav>
  );
}

function RelatedCard({ article }) {
  return (
    <Link href={`/berita/${article.id}`} className="group block">
      <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-line-soft">
        <SafeImage
          src={article.image}
          alt={article.title}
          sizes="(min-width: 1024px) 270px, 90vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <h3 className="mt-4 line-clamp-3 text-[15px] font-semibold leading-snug text-ink transition-colors group-hover:text-brand">
        {article.title}
      </h3>
      <div className="mt-3">
        <ArticleMeta article={article} />
      </div>
    </Link>
  );
}

function Detail({ article, articles }) {
  const popular = pickPopular(articles, 3, [article.id]);
  const related = pickRelated(articles, article, 3);

  return (
    <div className="container-page pb-24 pt-7 lg:pt-8">
      <Breadcrumb article={article} />

      <div className="mt-8 grid gap-12 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-10">
        <article className="min-w-0">
          <h1 className="text-[30px] font-bold leading-[1.3] tracking-[-0.025em] text-ink sm:text-[36px] lg:text-[40px]">
            {article.title}
          </h1>

          <div className="mt-4">
            <ArticleMeta article={article} size="md" />
          </div>

          <figure className="mt-7">
            <div className="relative aspect-video overflow-hidden rounded-xl bg-line-soft">
              <SafeImage
                src={article.image}
                alt={article.title}
                priority
                sizes="(min-width: 1024px) 855px, 100vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 text-xs text-muted">
              Gambar: {article.source}
            </figcaption>
          </figure>

          <div className="mt-8 text-base leading-[1.85] text-body">
            {article.summary ? (
              <p>{article.summary}</p>
            ) : (
              <p>
                Ringkasan belum tersedia. Baca laporan lengkapnya langsung di
                situs sumber.
              </p>
            )}

            <a
              href={article.link}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
            >
              Baca artikel lengkap di {article.source}
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>

            <p className="mt-4 text-xs leading-relaxed text-muted">
              Berita Kini menampilkan ringkasan dari {article.source}.
              Selengkapnya tersedia di situs sumber.
            </p>
          </div>

          <CommentSection key={article.id} articleId={article.id} />

          {related.length ? (
            <section className="mt-16" aria-labelledby="berita-terkait-heading">
              <div className="flex items-center justify-between gap-4">
                <SectionHeading id="berita-terkait-heading" title="Berita Terkait" />
                <Link
                  href={`/?kategori=${article.category}#rekomendasi`}
                  className="shrink-0 rounded-md border border-brand px-4 py-2 text-xs font-semibold text-brand transition-colors hover:bg-brand hover:text-white"
                >
                  Lihat Semua
                </Link>
              </div>

              <div className="mt-7 grid gap-6 sm:grid-cols-3">
                {related.map((item) => (
                  <RelatedCard key={item.id} article={item} />
                ))}
              </div>
            </section>
          ) : null}
        </article>

        <PopularStories
          items={popular}
          variant="sidebar"
          className="lg:sticky lg:top-28 lg:self-start"
        />
      </div>
    </div>
  );
}

export default async function Page({ params }) {
  const { id } = await params;
  const articles = await getArticles();
  const article = articles.find((item) => item.id === id);

  if (!article) notFound();

  return <Detail article={article} articles={articles} />;
}
