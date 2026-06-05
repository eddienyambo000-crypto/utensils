"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const HeroScene = dynamic(() => import("./HeroScene"), { ssr: false });

/**
 * Lazy, resilient mount for the hero 3D. Renders a branded static fallback
 * when WebGL is unavailable or the user prefers reduced motion, so the hero
 * never breaks or janks on low-power devices.
 */
export default function HeroCanvas() {
  const [mode, setMode] = useState<"loading" | "3d" | "fallback">("loading");

  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let webgl = false;
    try {
      const c = document.createElement("canvas");
      webgl = !!(
        c.getContext("webgl2") || c.getContext("webgl")
      );
    } catch {
      webgl = false;
    }
    setMode(reduce || !webgl ? "fallback" : "3d");
  }, []);

  if (mode === "fallback") {
    return (
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 38%, rgba(201,168,106,0.14), transparent 70%), radial-gradient(40% 40% at 70% 60%, rgba(184,188,194,0.10), transparent 70%)",
        }}
      />
    );
  }

  return (
    <div className="absolute inset-0">
      {mode === "3d" && <HeroScene />}
    </div>
  );
}
