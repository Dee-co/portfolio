"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";
import ProjectCard from "./ProjectCard";
import { projects } from "@/data/portfolio";

const filters = [
  { key: "all", label: "All" },
  { key: "work", label: "At Delibo" },
  { key: "personal", label: "Personal" },
] as const;

type FilterKey = (typeof filters)[number]["key"];

export default function ProjectsGrid() {
  const [active, setActive] = useState<FilterKey>("all");
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const list = projects.filter((p) => active === "all" || p.category === active);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter projects"
        className="inline-flex flex-wrap gap-1 rounded-full border border-white/80 bg-white/55 p-1 shadow-sm backdrop-blur-xl"
      >
        {filters.map((f) => (
          <button
            key={f.key}
            role="tab"
            aria-selected={active === f.key}
            onClick={() => setActive(f.key)}
            className={clsx(
              "relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
              active === f.key ? "text-white" : "text-zinc-600 hover:text-zinc-950"
            )}
          >
            {active === f.key && (
              <motion.span
                layoutId="filter-pill"
                className="absolute inset-0 z-0 rounded-full bg-gradient-to-b from-blue-500 to-blue-600 shadow-sm shadow-blue-600/25"
                transition={{ type: "spring", stiffness: 420, damping: 32 }}
              />
            )}
            <span className="relative z-10">{f.label}</span>
          </button>
        ))}
      </div>

      {isMobile ? (
        <div className="mt-8 grid gap-5">
          {list.map((p) => (
            <div key={p.slug}>
              <ProjectCard project={p} />
            </div>
          ))}
        </div>
      ) : (
        <motion.div layout className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.div
                key={p.slug}
                layout
                initial={{ opacity: 0, y: 16, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25, delay: i * 0.03 }}
              >
                <ProjectCard project={p} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
