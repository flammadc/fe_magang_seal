export default function SectionHeading({
  id,
  title,
  compact = false,
  className = "",
  children,
}) {
  return (
    <div className={`flex items-center justify-between gap-4 ${className}`}>
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="h-6 w-1 shrink-0 bg-brand" />
        <h2
          id={id}
          className={`font-bold tracking-[-0.02em] text-ink ${
            compact ? "text-lg" : "text-[22px] sm:text-2xl"
          }`}
        >
          {title}
        </h2>
      </div>
      {children}
    </div>
  );
}
