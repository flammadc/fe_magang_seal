export const CATEGORIES = [
  { slug: "terbaru", label: "Terbaru" },
  { slug: "nasional", label: "Nasional" },
  { slug: "internasional", label: "Internasional" },
  { slug: "ekonomi", label: "Ekonomi" },
  { slug: "olahraga", label: "Olahraga" },
  { slug: "teknologi", label: "Teknologi" },
  { slug: "hiburan", label: "Hiburan" },
  { slug: "gaya-hidup", label: "Gaya Hidup" },
];

export const CATEGORY_LABELS = Object.fromEntries(
  CATEGORIES.map(({ slug, label }) => [slug, label])
);

export function isCategorySlug(value) {
  return CATEGORIES.some(({ slug }) => slug === value);
}
