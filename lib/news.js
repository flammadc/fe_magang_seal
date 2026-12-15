import { createHash } from "node:crypto";
import { cacheLife } from "next/cache";
import { CATEGORY_LABELS } from "./categories";

const API_BASE = "https://berita-indo-api-next.vercel.app/api";
const REQUEST_TIMEOUT_MS = 9000;
const SUMMARY_LIMIT = 360;

// Each source is fetched per topic so every article keeps a reliable category.
const TASKS = [
  { path: "cnn-news/nasional", source: "CNN Indonesia", category: "nasional" },
  { path: "cnn-news/internasional", source: "CNN Indonesia", category: "internasional" },
  { path: "cnn-news/ekonomi", source: "CNN Indonesia", category: "ekonomi" },
  { path: "cnn-news/olahraga", source: "CNN Indonesia", category: "olahraga" },
  { path: "cnn-news/teknologi", source: "CNN Indonesia", category: "teknologi" },
  { path: "cnn-news/hiburan", source: "CNN Indonesia", category: "hiburan" },
  { path: "cnn-news/gaya-hidup", source: "CNN Indonesia", category: "gaya-hidup" },
  { path: "cnbc-news/news", source: "CNBC Indonesia", category: "nasional" },
  { path: "cnbc-news/market", source: "CNBC Indonesia", category: "ekonomi" },
  { path: "cnbc-news/entrepreneur", source: "CNBC Indonesia", category: "ekonomi" },
  { path: "cnbc-news/syariah", source: "CNBC Indonesia", category: "ekonomi" },
  { path: "cnbc-news/tech", source: "CNBC Indonesia", category: "teknologi" },
  { path: "cnbc-news/lifestyle", source: "CNBC Indonesia", category: "gaya-hidup" },
  { path: "antara-news/politik", source: "Antara News", category: "nasional" },
  { path: "antara-news/hukum", source: "Antara News", category: "nasional" },
  { path: "antara-news/ekonomi", source: "Antara News", category: "ekonomi" },
  { path: "antara-news/olahraga", source: "Antara News", category: "olahraga" },
  { path: "antara-news/dunia", source: "Antara News", category: "internasional" },
  { path: "antara-news/hiburan", source: "Antara News", category: "hiburan" },
  { path: "antara-news/lifestyle", source: "Antara News", category: "gaya-hidup" },
  { path: "antara-news/tekno", source: "Antara News", category: "teknologi" },
];

const IMAGE_ALLOWLIST = [
  "detik.net.id",
  "antaranews.com",
  "kompas.com",
  "cnnindonesia.com",
  "cnbcindonesia.com",
  "tempo.co",
];

const ENTITIES = {
  amp: "&",
  apos: "'",
  gt: ">",
  hellip: "…",
  ldquo: "“",
  lsquo: "‘",
  lt: "<",
  mdash: "—",
  nbsp: " ",
  ndash: "–",
  quot: '"',
  rdquo: "”",
  rsquo: "’",
};

let hasWarned = false;

function warnOnce(message) {
  if (hasWarned) return;
  hasWarned = true;
  console.warn(`[Berita Kini] ${message}`);
}

function decodeEntities(value) {
  return value.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (match, entity) => {
    if (entity.startsWith("#")) {
      const isHex = entity[1].toLowerCase() === "x";
      const code = Number.parseInt(entity.slice(isHex ? 2 : 1), isHex ? 16 : 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : match;
    }
    return ENTITIES[entity.toLowerCase()] ?? match;
  });
}

function cleanText(value) {
  if (typeof value !== "string") return "";
  return decodeEntities(value.replace(/<[^>]*>/g, " "))
    .replace(/\s+/g, " ")
    .replace(/\s+([.,;:!?])/g, "$1")
    .trim();
}

function truncate(value, limit) {
  if (value.length <= limit) return value;
  const cut = value.slice(0, limit);
  const lastSpace = cut.lastIndexOf(" ");
  return `${cut.slice(0, lastSpace > 40 ? lastSpace : limit).trim()}…`;
}

function normalizeImage(value) {
  if (typeof value !== "string") return null;
  let url = value.trim();
  if (!url) return null;
  if (url.startsWith("//")) url = `https:${url}`;

  try {
    const parsed = new URL(url);
    parsed.protocol = "https:";
    const host = parsed.hostname.toLowerCase();
    const allowed = IMAGE_ALLOWLIST.some(
      (domain) => host === domain || host.endsWith(`.${domain}`)
    );
    return allowed ? parsed.toString() : null;
  } catch {
    return null;
  }
}

function pickImage(image) {
  if (typeof image === "string") return normalizeImage(image);
  if (image && typeof image === "object") {
    return normalizeImage(image.large || image.small || image.url);
  }
  return null;
}

function normalizeLink(value) {
  if (typeof value !== "string") return null;
  try {
    const parsed = new URL(value);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;
    parsed.hash = "";
    return parsed.toString();
  } catch {
    return null;
  }
}

function normalizeDate(value) {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

function normalizeArticle(item, source, category) {
  if (!item || typeof item !== "object") return null;

  const title = cleanText(item.title);
  const link = normalizeLink(item.link);
  const date = normalizeDate(item.isoDate || item.pubDate || item.date);

  if (!title || !link || !date) {
    warnOnce("Sebagian data berita dilewati karena judul, tautan, atau tanggal tidak valid.");
    return null;
  }

  const summary = truncate(
    cleanText(item.contentSnippet || item.description || item.content || ""),
    SUMMARY_LIMIT
  );

  return {
    id: createHash("sha1").update(link).digest("base64url"),
    title,
    link,
    summary,
    image: pickImage(item.image),
    date,
    category,
    categoryLabel: CATEGORY_LABELS[category] ?? "Terbaru",
    source,
  };
}

async function loadTopic({ path, source, category }) {
  const response = await fetch(`${API_BASE}/${path}`, {
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const payload = await response.json();
  const items = Array.isArray(payload?.data) ? payload.data : [];
  return items
    .map((item) => normalizeArticle(item, source, category))
    .filter(Boolean);
}

async function fetchTopic(task) {
  const attempts = 2;
  let lastError;

  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      return await loadTopic(task);
    } catch (error) {
      lastError = error;
      if (attempt < attempts) {
        await new Promise((resolve) => setTimeout(resolve, 400));
      }
    }
  }

  warnOnce(
    `Gagal memuat ${task.path}: ${lastError?.message ?? "kesalahan jaringan"}`
  );
  return [];
}

export async function getArticles() {
  "use cache";
  cacheLife({ revalidate: 300 });

  const groups = await Promise.all(TASKS.map(fetchTopic));
  const unique = new Map();

  for (const article of groups.flat()) {
    const existing = unique.get(article.link);
    if (!existing) {
      unique.set(article.link, article);
      continue;
    }

    // Keep the richest version when a story appears in more than one feed.
    if (!existing.image && article.image) existing.image = article.image;
    if (article.summary.length > existing.summary.length) {
      existing.summary = article.summary;
    }
  }

  return Array.from(unique.values()).sort((a, b) => {
    const byDate = Date.parse(b.date) - Date.parse(a.date);
    return byDate || a.title.localeCompare(b.title, "id");
  });
}

export async function getArticle(id) {
  const articles = await getArticles();
  return articles.find((article) => article.id === id) ?? null;
}

function isVideoTitle(title) {
  return /^video\b/i.test(title);
}

export function pickHeadlines(articles, limit = 5) {
  const illustrated = articles.filter((article) => article.image);
  const editorial = illustrated.filter((article) => !isVideoTitle(article.title));

  if (editorial.length >= 3) return editorial.slice(0, limit);
  if (illustrated.length) return illustrated.slice(0, limit);
  return articles.slice(0, limit);
}

export function pickPopular(articles, limit = 3, excludeIds = []) {
  const excluded = new Set(excludeIds);
  const picked = [];
  const categories = new Set();

  for (const article of articles) {
    if (picked.length >= limit) break;
    if (excluded.has(article.id) || !article.image) continue;
    if (isVideoTitle(article.title)) continue;
    if (categories.has(article.category)) continue;
    picked.push(article);
    categories.add(article.category);
  }

  if (picked.length < limit) {
    for (const article of articles) {
      if (picked.length >= limit) break;
      if (excluded.has(article.id)) continue;
      if (picked.some((item) => item.id === article.id)) continue;
      picked.push(article);
    }
  }

  return picked;
}

export function pickRelated(articles, article, limit = 3) {
  const sameCategory = [];
  const others = [];

  for (const item of articles) {
    if (item.id === article.id) continue;
    if (item.category === article.category) sameCategory.push(item);
    else others.push(item);
  }

  return [...sameCategory, ...others].slice(0, limit);
}
