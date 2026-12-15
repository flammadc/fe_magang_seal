import { SearchIcon } from "./Icons";

export default function SearchForm({ q = "" }) {
  return (
    <form
      action="/#rekomendasi"
      method="get"
      role="search"
      className="relative w-full lg:w-[367px]"
    >
      <label htmlFor="cari-berita" className="sr-only">
        Cari berita
      </label>
      <input
        id="cari-berita"
        name="q"
        type="search"
        defaultValue={q}
        placeholder="Cari disini..."
        className="h-11 w-full rounded-lg border border-line bg-white pl-4 pr-11 text-sm text-ink placeholder:text-muted focus:border-brand focus:outline-none focus:ring-1 focus:ring-brand"
      />
      <button
        type="submit"
        aria-label="Cari berita"
        className="absolute right-1 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-md text-muted transition-colors hover:text-brand"
      >
        <SearchIcon className="h-5 w-5" />
      </button>
    </form>
  );
}
