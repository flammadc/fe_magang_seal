import { formatDateShort } from "@/lib/format";

export default function ArticleMeta({ article, size = "sm", className = "" }) {
  const textSize = size === "md" ? "text-[13px]" : "text-xs";

  return (
    <div className={`flex flex-wrap items-center gap-2 ${textSize} ${className}`}>
      <span className="font-medium text-brand">{article.categoryLabel}</span>
      <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#C7C7C7]" />
      <time dateTime={article.date} className="text-muted">
        {formatDateShort(article.date)}
      </time>
    </div>
  );
}
