"use client";

import {
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type ElementType,
} from "react";

/**
 * Scroll-reveal wrapper. Animates opacity + translateY once on enter.
 * Renders any element via `as`. Respects reduced-motion (via .reveal CSS).
 */
export default function Reveal({
  children,
  as = "div",
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  as?: ElementType;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Tag = as as ComponentType<Record<string, unknown>>;
  const tagProps: Record<string, unknown> = {
    ref,
    className: `reveal ${shown ? "in" : ""} ${className}`,
    style: { transitionDelay: `${delay}ms` },
  };
  return <Tag {...tagProps}>{children}</Tag>;
}
