"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Smartphone } from "lucide-react";
import { profile } from "@/data/portfolio";

const architectureRows = [
  { label: "Mobile", value: "React Native · Redux Toolkit" },
  { label: "Web & Micro-FE", value: "React.js · Vue.js 3 · Quasar" },
  { label: "Real-Time", value: "Socket.io · MQTT · Electron" },
  { label: "Payments", value: "Razorpay · UPI Intent · GraphQL" },
];

const container = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1] as const,
      staggerChildren: 0.08,
      delayChildren: 0.18,
    },
  },
};

const item = {
  hidden: { opacity: 0, x: -12 },
  show: { opacity: 1, x: 0, transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as const } },
};

export default function HeroCard() {
  const cardRef = useRef<HTMLDivElement>(null);
  const [canTilt, setCanTilt] = useState(false);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    setCanTilt(window.matchMedia("(min-width: 768px) and (pointer: fine)").matches);
  }, []);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), { stiffness: 260, damping: 26 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), { stiffness: 260, damping: 26 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    if (!canTilt) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  }

  function handleMouseLeave() {
    if (!canTilt) return;
    mouseX.set(0);
    mouseY.set(0);
  }

  return (
    <motion.div
      ref={cardRef}
      variants={canTilt ? container : undefined}
      initial={canTilt ? "hidden" : false}
      animate={canTilt ? "show" : undefined}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={canTilt ? { perspective: 1000 } : undefined}
      className="mx-auto w-full max-w-md"
    >
      <motion.div
        style={canTilt ? { rotateX, rotateY, transformStyle: "preserve-3d" } : undefined}
        className="apple-glass group/hero relative overflow-hidden shadow-[0_24px_56px_-10px_rgba(15,23,42,0.16)]"
      >
        {/* Diagonal glossy sheen sweep (desktop only) */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 hidden -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-1000 ease-out md:block md:group-hover/hero:translate-x-full"
        />
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-white/60 px-5 py-3.5">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <motion.span
                animate={{ scale: [1, 1.8, 1], opacity: [0.8, 0, 0.8] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inline-flex h-full w-full rounded-full bg-emerald-500"
              />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="font-mono text-xs font-medium text-zinc-700">shipped-in-production</span>
          </div>
          <span className="rounded-full border border-white/80 bg-white/70 px-2.5 py-0.5 font-mono text-[10px] font-medium text-zinc-600">
            v4.0+ yrs
          </span>
        </div>

        {/* Live Store Releases */}
        <div className="border-b border-white/60 p-5">
          <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">Live store releases</p>
          <div className="mt-3 space-y-2.5">
            {profile.storeLinks.map((store) => (
              <motion.a
                key={store.url}
                variants={item}
                whileHover={{ x: 4, scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                transition={{ type: "spring", stiffness: 420, damping: 28 }}
                href={store.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-white/80 bg-white/65 px-4 py-3 shadow-sm backdrop-blur-md transition-colors hover:border-white hover:bg-white/90"
              >
                <div className="flex items-center gap-3">
                  <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-[#0071e3] to-sky-500 text-white shadow-sm">
                    <Smartphone size={16} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-zinc-900">{store.name}</p>
                    <p className="font-mono text-[11px] text-zinc-500">{store.platform}</p>
                  </div>
                </div>
                <ArrowUpRight
                  size={16}
                  className="text-zinc-400 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#0071e3]"
                />
              </motion.a>
            ))}
          </div>
        </div>

        {/* Stack spec */}
        <div className="p-5">
          <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">Core stack</p>
          <dl className="mt-3 space-y-2.5">
            {architectureRows.map((row) => (
              <motion.div
                key={row.label}
                variants={item}
                className="flex items-baseline justify-between gap-4 text-xs"
              >
                <dt className="font-mono text-zinc-500">{row.label}</dt>
                <dd className="text-right font-medium text-zinc-800">{row.value}</dd>
              </motion.div>
            ))}
          </dl>
        </div>
      </motion.div>
    </motion.div>
  );
}
