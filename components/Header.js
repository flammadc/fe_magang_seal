"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { CATEGORIES } from "@/lib/categories";
import Logo from "./Logo";
import { CloseIcon, MenuIcon } from "./Icons";

function getActiveCategory(pathname, params) {
  if (pathname !== "/") return "";
  const slug = params.get("kategori");
  return CATEGORIES.some((category) => category.slug === slug) ? slug : "terbaru";
}

function NavItems({ active, scrolled, onNavigate }) {
  return CATEGORIES.map(({ slug, label }) => {
    const isActive = slug === active;
    const href = slug === "terbaru" ? "/" : `/?kategori=${slug}#rekomendasi`;
    const tone = scrolled
      ? isActive
        ? "font-semibold text-white"
        : "text-white/85 hover:text-white"
      : isActive
        ? "font-semibold text-brand"
        : "text-[#5f6368] hover:text-brand";

    return (
      <Link
        key={slug}
        href={href}
        className={`rounded-md px-3 py-2 text-[15px] transition-colors ${tone}`}
        aria-current={isActive ? "page" : undefined}
        onClick={onNavigate}
      >
        {label}
      </Link>
    );
  });
}

function DesktopNav({ scrolled, onNavigate }) {
  const pathname = usePathname();
  const params = useSearchParams();
  const active = getActiveCategory(pathname, params);

  return <NavItems active={active} scrolled={scrolled} onNavigate={onNavigate} />;
}

function DesktopNavFallback({ scrolled }) {
  return <NavItems active="" scrolled={scrolled} />;
}

function MobileNav({ scrolled, onNavigate }) {
  const pathname = usePathname();
  const params = useSearchParams();
  const active = getActiveCategory(pathname, params);

  return CATEGORIES.map(({ slug, label }) => {
    const isActive = slug === active;
    const href = slug === "terbaru" ? "/" : `/?kategori=${slug}#rekomendasi`;

    return (
      <Link
        key={slug}
        href={href}
        onClick={onNavigate}
        className={`flex items-center justify-between border-b py-3 text-[15px] transition-colors last:border-b-0 ${
          scrolled ? "border-white/15" : "border-line-soft"
        } ${isActive ? "font-semibold" : ""}`}
        aria-current={isActive ? "page" : undefined}
      >
        <span>{label}</span>
        {isActive ? (
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-current" />
        ) : null}
      </Link>
    );
  });
}

function MobileNavFallback({ scrolled }) {
  return CATEGORIES.map(({ slug, label }) => (
    <Link
      key={slug}
      href={slug === "terbaru" ? "/" : `/?kategori=${slug}#rekomendasi`}
      className={`flex items-center border-b py-3 text-[15px] ${
        scrolled ? "border-white/15" : "border-line-soft"
      }`}
    >
      {label}
    </Link>
  ));
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-brand text-white" : "bg-white text-ink"
      }`}
    >
      <div
        className={`container-page flex items-center justify-between gap-6 transition-[height] duration-300 ${
          scrolled ? "h-20" : "h-[88px] lg:h-[104px]"
        }`}
      >
        <Link
          href="/"
          aria-label="Berita Kini — Beranda"
          onClick={closeMenu}
          className="shrink-0"
        >
          <Logo light={scrolled} />
        </Link>

        <nav aria-label="Kategori berita" className="hidden items-center gap-0.5 lg:flex">
          <Suspense fallback={<DesktopNavFallback scrolled={scrolled} />}>
            <DesktopNav scrolled={scrolled} onNavigate={closeMenu} />
          </Suspense>
        </nav>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-md lg:hidden"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          aria-controls="menu-mobile"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      {open ? (
        <div
          id="menu-mobile"
          className={`absolute inset-x-0 top-full border-t px-5 pb-6 pt-2 shadow-xl lg:hidden ${
            scrolled
              ? "border-white/15 bg-brand text-white"
              : "border-line bg-white text-ink"
          }`}
        >
          <nav aria-label="Kategori berita">
            <Suspense
              fallback={
                <MobileNavFallback scrolled={scrolled} />
              }
            >
              <MobileNav scrolled={scrolled} onNavigate={closeMenu} />
            </Suspense>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
