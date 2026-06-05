const ITEMS = [
  "Forged, not stamped",
  "18/10 stainless",
  "A lifetime guarantee",
  "Delivered across Kigali",
  "The art of the table",
  "Tri-ply heat control",
  "Pay with MoMo",
];

export default function Marquee() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div className="relative overflow-hidden border-y border-white/8 bg-obsidian-soft py-5">
      <div className="flex w-max animate-marquee whitespace-nowrap">
        {row.map((item, i) => (
          <span key={i} className="flex items-center">
            <span className="px-8 font-display text-lg text-porcelain-dim/70">
              {item}
            </span>
            <span className="text-champagne/70">✦</span>
          </span>
        ))}
      </div>
      {/* edge fades */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-obsidian-soft to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-obsidian-soft to-transparent" />
    </div>
  );
}
