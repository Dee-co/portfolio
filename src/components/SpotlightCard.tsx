"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import clsx from "clsx";

type Props = {
  children: React.ReactNode;
  className?: string;
  hoverLift?: boolean;
};

export default function SpotlightCard({ children, className, hoverLift = true }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      whileHover={hoverLift ? { y: -5, scale: 1.008 } : undefined}
      transition={{ type: "spring", stiffness: 360, damping: 26 }}
      className={clsx(
        "apple-glass group relative overflow-hidden transition-all duration-300 hover:border-white hover:shadow-[0_18px_44px_-8px_rgba(15,23,42,0.16)]",
        className
      )}
    >
      {/* Interactive cursor gloss */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), rgba(255, 255, 255, 0.78), transparent 48%)",
        }}
      />
      {/* Diagonal glossy sheen sweep on hover */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
      />
      <div className="relative h-full">{children}</div>
    </motion.div>
  );
}
