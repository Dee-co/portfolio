import Link from "next/link";
import { ArrowRight, Download, Mail, MapPin, Phone } from "lucide-react";
import HeroCard from "@/components/HeroCard";
import Marquee from "@/components/Marquee";
import Reveal from "@/components/Reveal";
import TextReveal from "@/components/TextReveal";
import CountUp from "@/components/CountUp";
import SectionHeading from "@/components/SectionHeading";
import SpotlightCard from "@/components/SpotlightCard";
import ProjectCard from "@/components/ProjectCard";
import ProjectIcon from "@/components/ProjectIcon";
import CopyEmail from "@/components/CopyEmail";
import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import { profile, projects, stats, whatIDo } from "@/data/portfolio";

export default function HomePage() {
  const featured = projects.filter((p) => p.featured);

  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-5 pb-16 pt-32 md:pt-40">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <Reveal y={10}>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/60 px-3.5 py-1 font-mono text-xs text-zinc-700 shadow-sm backdrop-blur-xl">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {profile.title} at {profile.company}
              </span>
            </Reveal>

            <h1 className="mt-5 text-4xl font-bold leading-[1.08] tracking-tight text-zinc-900 md:text-6xl">
              <TextReveal text={profile.name} delay={0.05} />
            </h1>

            <Reveal delay={0.18}>
              <p className="mt-3 font-mono text-sm font-medium text-[#0071e3] md:text-base">
                {profile.subtitle}
              </p>
            </Reveal>

            <Reveal delay={0.24}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 md:text-lg">
                {profile.summary}
              </p>
            </Reveal>

            <Reveal delay={0.3}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/projects" className="btn-primary group">
                  View shipped work
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
                </Link>
                <a href={profile.resumeUrl} download className="btn-ghost">
                  <Download size={16} /> Resume PDF
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.36}>
              <div className="mt-8 flex flex-wrap items-center gap-4 text-sm text-zinc-600">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#0071e3]"
                >
                  <GithubIcon className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#0071e3]"
                >
                  <LinkedinIcon className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
                <span className="h-3.5 w-px bg-zinc-400/40" />
                <span className="flex items-center gap-1.5 text-zinc-600">
                  <MapPin size={14} /> {profile.location}
                </span>
              </div>
            </Reveal>
          </div>

          <HeroCard />
        </div>

        {/* Metrics with animated count-up */}
        <Reveal delay={0.14} className="mt-16">
          <div className="apple-glass grid grid-cols-2 divide-y divide-white/60 overflow-hidden md:grid-cols-4 md:divide-x md:divide-y-0">
            {stats.map((s) => (
              <div key={s.label} className="px-6 py-5 transition-colors hover:bg-white/45">
                <p className="font-mono text-2xl font-bold tracking-tight text-[#0071e3] md:text-3xl">
                  <CountUp value={s.value} />
                </p>
                <p className="mt-1 text-xs text-zinc-600">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      <Marquee />

      {/* Capabilities */}
      <section className="section-pad">
        <SectionHeading
          eyebrow="Capabilities"
          title="Mobile apps, real-time systems, and web platforms"
          text={profile.intro}
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {whatIDo.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.07} className="h-full">
              <SpotlightCard className="h-full">
                <div className="flex items-start gap-4 p-6">
                  <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/80 bg-white/75 text-[#0071e3] shadow-sm transition-colors group-hover:bg-[#0071e3] group-hover:text-white">
                    <ProjectIcon name={item.icon} className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-zinc-900">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">{item.text}</p>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Featured work */}
      <section id="work" className="section-pad pt-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Selected work"
            title="Products built and shipped"
          />
          <Reveal>
            <Link href="/projects" className="btn-ghost group">
              All projects
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08} className="h-full">
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section-pad pt-4">
        <Reveal>
          <div className="apple-glass relative overflow-hidden p-8 md:p-12">
            <div className="grid items-center gap-8 md:grid-cols-[1.2fr_0.8fr]">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#0071e3]">Contact</p>
                <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-zinc-900 md:text-3xl">
                  Open to mobile &amp; frontend engineering roles
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-600 md:text-base">
                  Looking for a React Native or Frontend engineer who ships to production? Reach out directly by email or phone.
                </p>
              </div>

              <div className="flex flex-col gap-3 md:items-end">
                <div className="flex flex-wrap gap-2.5">
                  <a href={`mailto:${profile.email}`} className="btn-primary">
                    <Mail size={15} /> {profile.email}
                  </a>
                  <CopyEmail email={profile.email} />
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-zinc-600">
                  <a href={`tel:${profile.phone.replace(/-/g, "")}`} className="flex items-center gap-1.5 transition-colors hover:text-[#0071e3]">
                    <Phone size={13} /> {profile.phone}
                  </a>
                  <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 transition-colors hover:text-[#0071e3]">
                    <LinkedinIcon className="h-3.5 w-3.5" /> LinkedIn
                  </a>
                  <a href={profile.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 transition-colors hover:text-[#0071e3]">
                    <GithubIcon className="h-3.5 w-3.5" /> GitHub
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
