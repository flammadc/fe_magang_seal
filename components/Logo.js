const RING_A = {
  x: 6,
  y: 6,
  width: 20,
  height: 20,
  rx: 7,
  transform: "rotate(45 16 16)",
};

const RING_B = {
  x: 22,
  y: 22,
  width: 20,
  height: 20,
  rx: 7,
  transform: "rotate(45 32 32)",
};

export default function Logo({ light = false, className = "" }) {
  return (
    <span className={`inline-flex items-center gap-3 ${light ? "text-white" : "text-ink"} ${className}`}>
      <svg
        viewBox="0 0 48 48"
        className={`h-11 w-11 shrink-0 ${light ? "text-white" : "text-brand"}`}
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <mask
            id="berita-kini-chain"
            maskUnits="userSpaceOnUse"
            x="0"
            y="0"
            width="48"
            height="48"
          >
            <rect width="48" height="48" fill="black" />
            <rect {...RING_A} stroke="white" strokeWidth="2.8" />
            <rect {...RING_B} stroke="white" strokeWidth="2.8" />
            <rect {...RING_B} stroke="black" strokeWidth="7" />
            <rect {...RING_B} stroke="white" strokeWidth="2.8" />
          </mask>
        </defs>

        <g
          mask="url(#berita-kini-chain)"
          stroke="currentColor"
          strokeWidth="2.8"
        >
          <rect {...RING_A} />
          <rect {...RING_B} />
        </g>
      </svg>
      <span className="text-[28px] font-bold leading-none tracking-[-0.03em]">
        Berita Kini
      </span>
    </span>
  );
}
