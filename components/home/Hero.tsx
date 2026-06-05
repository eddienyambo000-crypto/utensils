import Link from "next/link";
import HeroCanvas from "@/components/three/HeroCanvas";

export default function Hero() {
  return (
    <section className="relative grain min-h-[100svh] w-full overflow-hidden">
      {/* 3D layer */}
      <HeroCanvas />

      {/* Vignette + bottom fade to blend into the page */}
      <div className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(120%_90%_at_50%_10%,transparent_40%,rgba(10,10,11,0.55))]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-40 bg-gradient-to-b from-transparent to-obsidian" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1280px] flex-col justify-center px-5 md:px-8">
        <p className="label mb-6 flex items-center gap-3">
          <span className="inline-block h-px w-8 bg-champagne/70" />
          Oreste Utensil · Kigali
        </p>

        <h1 className="font-display max-w-[14ch] text-[clamp(2.8rem,8vw,6.5rem)] font-semibold leading-[0.95]">
          <span className="block text-steel">Set the table</span>
          <span className="block text-champagne-grad">like it matters.</span>
        </h1>

        <p className="mt-7 max-w-xl text-[1.05rem] leading-[1.7] text-porcelain-dim/85">
          Premium cookware, cutlery and tableware — engineered to last a
          lifetime and designed to be seen. Crafted for the modern Rwandan home.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="/shop"
            className="group inline-flex items-center gap-2 rounded-full bg-porcelain px-7 py-4 text-sm font-semibold text-obsidian transition-colors duration-300 hover:bg-champagne"
          >
            Shop the collection
            <svg className="transition-transform duration-300 group-hover:translate-x-1" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-4 text-sm text-porcelain transition-colors duration-300 hover:border-champagne/60 hover:text-champagne"
          >
            Our craft
          </Link>
        </div>

        <p className="mt-10 font-mono text-[0.72rem] tracking-wide text-ash">
          Pay with MoMo or card · Delivered across Kigali
        </p>
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2">
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-white/15 p-1.5">
          <span className="h-2 w-1 rounded-full bg-champagne motion-safe:animate-bounce" />
        </div>
      </div>
    </section>
  );
}
