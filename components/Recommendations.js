import Link from "next/link";
import ArticleCard from "./ArticleCard";
import Pagination from "./Pagination";
import SearchForm from "./SearchForm";
import SectionHeading from "./SectionHeading";
import { CATEGORIES } from "@/lib/categories";
import { getArticles } from "@/lib/news";

const PAGE_SIZE = 8;

function readParam(value) {
  return Array.isArray(value) ? value[0] : value;
}

function normalize(value) {
  return value.toLocaleLowerCase("id-ID").trim();
}

export default async function Recommendations({ searchParams }) {
  const [params, articles] = await Promise.all([
    searchParams ?? {},
    getArticles(),
  ]);
  const categoryParam = readParam(params.kategori);
  const kategori = CATEGORIES.some(({ slug }) => slug === categoryParam)
    ? categoryParam
    : "terbaru";
  const q = (readParam(params.q) ?? "").trim();

  const byCategory =
    kategori === "terbaru"
      ? articles
      : articles.filter((article) => article.category === kategori);

  const needle = normalize(q);
  const filtered = needle
    ? byCategory.filter((article) =>
        normalize(`${article.title} ${article.summary}`).includes(needle)
      )
    : byCategory;

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const requestedPage = Number.parseInt(readParam(params.page) ?? "1", 10);
  const page = Math.min(
    Math.max(Number.isFinite(requestedPage) ? requestedPage : 1, 1),
    totalPages
  );

  const startIndex = (page - 1) * PAGE_SIZE;
  const visible = filtered.slice(startIndex, startIndex + PAGE_SIZE);
  const start = filtered.length ? startIndex + 1 : 0;
  const end = Math.min(startIndex + PAGE_SIZE, filtered.length);

  const makeHref = (nextPage) => {
    const query = new URLSearchParams();
    if (kategori !== "terbaru") query.set("kategori", kategori);
    if (q) query.set("q", q);
    if (nextPage > 1) query.set("page", String(nextPage));
    const suffix = query.toString();
    return suffix ? `/?${suffix}#rekomendasi` : "/#rekomendasi";
  };

  return (
    <section
      id="rekomendasi"
      aria-labelledby="rekomendasi-heading"
      className="container-page mt-16 scroll-mt-28 lg:mt-24"
    >
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <SectionHeading id="rekomendasi-heading" title="Rekomendasi Untuk Anda" />
        <SearchForm q={q} />
      </div>

      {visible.length ? (
        <div className="mt-9 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className="mt-9 rounded-xl border border-dashed border-line px-6 py-16 text-center">
          <p className="text-lg font-semibold text-ink">
            Tidak ada berita yang cocok
          </p>
          <p className="mt-2 text-sm text-body">
            Coba kata kunci lain atau pilih kategori yang berbeda.
          </p>
          <Link
            href="/#rekomendasi"
            className="mt-6 inline-flex items-center rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
          >
            Tampilkan semua berita
          </Link>
        </div>
      )}

      <div className="mt-12 flex flex-col gap-6 border-t border-line-soft pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">
          {filtered.length
            ? `Showing ${start} to ${end} of ${filtered.length} results`
            : "Showing 0 of 0 results"}
        </p>

        <Pagination page={page} totalPages={totalPages} makeHref={makeHref} />
      </div>
    </section>
  );
}
