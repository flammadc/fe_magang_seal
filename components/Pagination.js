import Link from "next/link";
import { ChevronLeftIcon, ChevronRightIcon } from "./Icons";

function getPageItems(page, totalPages) {
  const visible = new Set([1, totalPages, page, page - 1, page + 1]);

  if (page <= 3) {
    [2, 3, 4].forEach((item) => visible.add(item));
  }

  if (page >= totalPages - 2) {
    [totalPages - 1, totalPages - 2, totalPages - 3].forEach((item) =>
      visible.add(item)
    );
  }

  const pages = Array.from(visible)
    .filter((item) => item >= 1 && item <= totalPages)
    .sort((a, b) => a - b);

  const items = [];
  pages.forEach((item, index) => {
    if (index > 0 && item - pages[index - 1] > 1) {
      items.push("ellipsis");
    }
    items.push(item);
  });

  return items;
}

function Arrow({ href, label, direction, disabled }) {
  const icon =
    direction === "previous" ? (
      <ChevronLeftIcon className="h-4 w-4" />
    ) : (
      <ChevronRightIcon className="h-4 w-4" />
    );

  const content = (
    <span
      className={`inline-flex h-8 items-center gap-1 rounded px-1.5 text-sm ${
        disabled ? "cursor-default text-[#C4C4C4]" : "text-body transition-colors hover:text-brand"
      }`}
    >
      {direction === "previous" ? icon : null}
      <span className="hidden sm:inline">{label}</span>
      {direction === "next" ? icon : null}
    </span>
  );

  if (disabled) {
    return <span aria-disabled="true">{content}</span>;
  }

  return (
    <Link href={href} aria-label={label} className="rounded">
      {content}
    </Link>
  );
}

export default function Pagination({ page, totalPages, makeHref }) {
  if (!totalPages || totalPages <= 1) return null;

  const items = getPageItems(page, totalPages);

  return (
    <nav aria-label="Navigasi halaman" className="flex items-center gap-1">
      <Arrow
        href={makeHref(page - 1)}
        label="Previous"
        direction="previous"
        disabled={page <= 1}
      />

      {items.map((item, index) =>
        item === "ellipsis" ? (
          <span
            key={`ellipsis-${index}`}
            aria-hidden="true"
            className="grid h-8 w-7 place-items-center text-sm text-muted"
          >
            …
          </span>
        ) : (
          <Link
            key={item}
            href={makeHref(item)}
            aria-label={`Halaman ${item}`}
            aria-current={item === page ? "page" : undefined}
            className={`grid h-8 min-w-8 place-items-center rounded px-1.5 text-sm transition-colors ${
              item === page
                ? "bg-brand font-medium text-white"
                : "text-body hover:bg-line-soft hover:text-brand"
            }`}
          >
            {item}
          </Link>
        )
      )}

      <Arrow
        href={makeHref(page + 1)}
        label="Next"
        direction="next"
        disabled={page >= totalPages}
      />
    </nav>
  );
}
