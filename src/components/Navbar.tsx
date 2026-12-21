"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import clsx from "clsx";
import { navLinks, profile } from "@/data/portfolio";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-4 z-50 flex justify-center px-4"
    >
      <nav
        aria-label="Main"
        className={clsx(
          "relative flex w-full max-w-4xl items-center justify-between rounded-full border px-3 py-2 backdrop-blur-2xl backdrop-saturate-150 transition-all duration-300",
          scrolled
            ? "border-white/85 bg-white/75 shadow-[0_8px_30px_rgba(15,23,42,0.08)]"
            : "border-white/70 bg-white/55 shadow-[0_4px_20px_rgba(15,23,42,0.04)]"
        )}
      >
        <Link
          href="/"
          className="flex items-center gap-2.5 rounded-full pl-1 pr-2.5 text-sm font-semibold tracking-tight text-zinc-900"
          aria-label={`${profile.name} home`}
        >
          <span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-[#0071e3] to-sky-500 font-mono text-xs font-bold text-white shadow-sm">
            {profile.initials}
          </span>
          <span className="hidden sm:inline">{profile.name}</span>
        </Link>

        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((l) => {
            const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={clsx(
                    "relative block rounded-full px-4 py-1.5 text-sm transition-colors",
                    active ? "font-semibold text-[#0071e3]" : "text-zinc-600 hover:text-zinc-950"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 z-0 rounded-full border border-white/90 bg-white/85 shadow-sm"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{l.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <Link
            href="/#contact"
            className="hidden rounded-full bg-[#0071e3] px-4 py-1.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0077ed] sm:inline-block"
          >
            Contact
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="grid h-8 w-8 place-items-center rounded-full border border-white/80 bg-white/70 text-zinc-800 md:hidden"
          >
            {open ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className="apple-glass absolute left-0 right-0 top-[calc(100%+10px)] p-2.5 shadow-xl md:hidden"
            >
              <ul className="flex flex-col gap-1">
                {navLinks.map((l) => {
                  const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
                  return (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className={clsx(
                          "block rounded-xl px-3.5 py-2.5 text-sm font-medium",
                          active ? "bg-white/80 text-[#0071e3]" : "text-zinc-700 hover:bg-white/60"
                        )}
                      >
                        {l.label}
                      </Link>
                    </li>
                  );
                })}
                <li className="pt-1">
                  <Link href="/#contact" className="btn-primary w-full">
                    Contact
                  </Link>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  );
}
