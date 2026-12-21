"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import SpotlightCard from "./SpotlightCard";
import ProjectIcon from "./ProjectIcon";
import type { Project } from "@/data/portfolio";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <SpotlightCard className="h-full">
      <article className="relative flex h-full flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <motion.div
            whileHover={{ rotate: -4, scale: 1.05 }}
            transition={{ type: "spring", stiffness: 380, damping: 20 }}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/80 bg-white/75 text-[#0071e3] shadow-sm backdrop-blur-md transition-colors group-hover:bg-[#0071e3] group-hover:text-white"
          >
            <ProjectIcon name={project.icon} className="h-5 w-5" />
          </motion.div>
          <span className="rounded-full border border-white/80 bg-white/65 px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-zinc-600 backdrop-blur-md">
            {project.category === "work" ? "At Delibo" : "Personal"}
          </span>
        </div>

        <h3 className="mt-5 text-lg font-semibold tracking-tight text-zinc-900">{project.title}</h3>
        <p className="mt-1 text-sm font-medium text-[#0071e3]">{project.tagline}</p>
        <p className="mt-3 text-sm leading-relaxed text-zinc-600">{project.description}</p>

        {project.highlights && (
          <ul className="mt-4 space-y-1.5 text-xs text-zinc-700">
            {project.highlights.map((h) => (
              <li key={h} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#0071e3]" />
                {h}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto pt-5">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </div>

          {project.links && project.links.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2 border-t border-white/60 pt-4">
              {project.links.map((link) => (
                <motion.a
                  key={link.url}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#0071e3]/25 bg-[#0071e3]/10 px-3.5 py-1.5 text-xs font-semibold text-[#0071e3] transition-colors hover:bg-[#0071e3] hover:text-white"
                >
                  {link.label} <ArrowUpRight size={14} />
                </motion.a>
              ))}
            </div>
          )}
        </div>
      </article>
    </SpotlightCard>
  );
}
