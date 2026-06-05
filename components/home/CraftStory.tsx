import Reveal from "@/components/site/Reveal";

const PILLARS = [
  {
    k: "Material",
    t: "Steel that earns its keep",
    d: "18/10 stainless and tri-ply bodies chosen for the way they conduct heat, resist stains, and survive everyday life in a busy kitchen.",
  },
  {
    k: "Balance",
    t: "Weighted to disappear",
    d: "Every handle is balanced so the tool feels like an extension of your hand — not something you fight with.",
  },
  {
    k: "Finish",
    t: "Made to be seen",
    d: "Mirror and satin finishes that catch the light on the table and hide the wear of real use.",
  },
];

const STATS = [
  { n: "18/10", l: "Stainless grade" },
  { n: "Lifetime", l: "Guarantee" },
  { n: "24h", l: "Kigali delivery" },
];

export default function CraftStory() {
  return (
    <section className="mx-auto max-w-[1280px] px-5 md:px-8 py-[var(--spacing-section)]">
      <div className="grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="label mb-3">03 — The craft</p>
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.4rem)] font-semibold leading-[1.05]">
            We don&apos;t sell utensils.
            <br />
            <span className="text-champagne-grad">We sell years of dinners.</span>
          </h2>
          <p className="mt-6 max-w-md text-[1.02rem] leading-[1.7] text-porcelain-dim/80">
            Oreste exists because good food deserves good tools. Everything we
            carry is chosen against one question: will it still be the best thing
            in the drawer in ten years?
          </p>

          <div className="mt-12 grid grid-cols-3 gap-6 border-t border-white/8 pt-8">
            {STATS.map((s) => (
              <div key={s.l}>
                <p className="font-display text-3xl font-semibold text-steel">{s.n}</p>
                <p className="label !text-[0.58rem] mt-2">{s.l}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          {PILLARS.map((p, i) => (
            <Reveal key={p.k} delay={i * 100}>
              <div className="group glass rounded-[var(--radius-card)] p-8 transition-colors duration-500 hover:border-champagne/30">
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-xs text-champagne">0{i + 1}</span>
                  <p className="label !text-champagne/80">{p.k}</p>
                </div>
                <h3 className="font-display mt-4 text-2xl font-semibold">{p.t}</h3>
                <p className="mt-3 max-w-xl leading-[1.7] text-porcelain-dim/75">{p.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
