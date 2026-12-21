import type { Metadata } from "next";
import { Download, GraduationCap, Mail, MapPin, Phone } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import SpotlightCard from "@/components/SpotlightCard";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import { education, experience, profile, skillGroups } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${profile.name}: experience, skills and education.`,
};

export default function ResumePage() {
  return (
    <div className="mx-auto max-w-4xl px-5 pb-16 pt-32 md:pt-40">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading eyebrow="Resume" title="Experience and technical skills" />
        <Reveal>
          <a href={profile.resumeUrl} download className="btn-primary">
            <Download size={16} /> Download PDF
          </a>
        </Reveal>
      </div>

      {/* Header card */}
      <Reveal className="mt-10">
        <SpotlightCard hoverLift={false}>
          <div className="p-6 md:p-7">
            <h3 className="text-xl font-bold text-zinc-900 md:text-2xl">{profile.name}</h3>
            <p className="mt-1 font-mono text-xs text-[#0071e3] md:text-sm">
              Software Developer | React Native | TypeScript | JavaScript | Redux Toolkit | React.js | 4+ Years
            </p>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-zinc-600 md:text-sm">
              <span className="flex items-center gap-1.5">
                <MapPin size={14} /> {profile.location}
              </span>
              <a href={`tel:${profile.phone.replace(/-/g, "")}`} className="flex items-center gap-1.5 hover:text-[#0071e3]">
                <Phone size={14} /> {profile.phone}
              </a>
              <a href={`mailto:${profile.email}`} className="flex items-center gap-1.5 hover:text-[#0071e3]">
                <Mail size={14} /> {profile.email}
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-[#0071e3]">
                <LinkedinIcon className="h-3.5 w-3.5" /> LinkedIn
              </a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-[#0071e3]">
                <GithubIcon className="h-3.5 w-3.5" /> GitHub
              </a>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-zinc-700">{profile.summary}</p>
          </div>
        </SpotlightCard>
      </Reveal>

      {/* Experience timeline */}
      <h3 className="mt-14 text-lg font-semibold text-zinc-900">Professional experience</h3>
      <ol className="relative mt-6 border-l border-white/80 pl-7">
        {experience.map((job) => (
          <li key={job.role + job.period} className="relative pb-10 last:pb-0">
            <span
              aria-hidden
              className="absolute -left-[33px] top-1.5 grid h-3.5 w-3.5 place-items-center rounded-full border border-[#0071e3] bg-white shadow-sm"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#0071e3]" />
            </span>
            <Reveal>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <h4 className="text-base font-semibold text-zinc-900">{job.role}</h4>
                {job.current && (
                  <span className="rounded-full border border-[#0071e3]/25 bg-[#0071e3]/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#0071e3]">
                    Current
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm text-zinc-600">
                <span className="font-medium text-zinc-900">{job.company}</span>
                {job.location ? `, ${job.location}` : ""} · <span className="font-mono text-xs">{job.period}</span>
              </p>
              <ul className="mt-3.5 space-y-2">
                {job.bullets.map((b) => (
                  <li key={b} className="flex gap-2.5 text-sm leading-relaxed text-zinc-700">
                    <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#0071e3]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>

      {/* Skills */}
      <h3 className="mt-14 text-lg font-semibold text-zinc-900">Technical skills</h3>
      <Reveal className="mt-5">
        <div className="apple-glass divide-y divide-white/60">
          {skillGroups.map((g) => (
            <div key={g.title} className="grid gap-1.5 px-6 py-4 sm:grid-cols-[200px_1fr] sm:gap-4">
              <p className="text-sm font-medium text-zinc-900">{g.title}</p>
              <p className="text-sm text-zinc-600">{g.items.join(", ")}</p>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Education */}
      <h3 className="mt-14 text-lg font-semibold text-zinc-900">Education</h3>
      <Reveal className="mt-5">
        <SpotlightCard hoverLift={false}>
          <div className="flex items-start gap-4 p-6">
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/80 bg-white/75 text-[#0071e3] shadow-sm">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <p className="font-semibold text-zinc-900">{education.degree}</p>
              <p className="mt-0.5 text-sm text-zinc-600">{education.school}</p>
              <p className="mt-1 font-mono text-xs text-zinc-500">Score: {education.score}</p>
            </div>
          </div>
        </SpotlightCard>
      </Reveal>
    </div>
  );
}
