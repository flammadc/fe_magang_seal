"use client";

export default function Error({ reset }) {
  return (
    <div className="container-page flex min-h-[55vh] flex-col items-center justify-center py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand">
        Kesalahan
      </p>
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-4xl">
        Terjadi kesalahan
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-body">
        Halaman gagal dimuat. Silakan coba lagi.
      </p>
      <button
        type="button"
        onClick={() => reset()}
        className="mt-8 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
      >
        Coba lagi
      </button>
    </div>
  );
}
