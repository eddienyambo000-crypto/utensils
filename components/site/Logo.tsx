import Link from "next/link";

/** Wordmark lockup — ORESTE over a spaced UTENSIL subline. */
export default function Logo({
  className = "",
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label="Oreste Utensil — home"
      className={`group inline-flex flex-col leading-none ${className}`}
    >
      <span className="font-display text-porcelain text-xl md:text-[1.6rem] font-semibold tracking-[-0.02em]">
        ORESTE
      </span>
      {!compact && (
        <span className="label !text-[0.58rem] !tracking-[0.42em] mt-1 text-ash transition-colors duration-500 group-hover:text-champagne">
          UTENSIL
        </span>
      )}
    </Link>
  );
}
