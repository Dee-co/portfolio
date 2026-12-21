import type { Metadata } from "next";
import { GraduationCap, MapPin, Briefcase } from "lucide-react";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import SpotlightCard from "@/components/SpotlightCard";
import ProjectIcon from "@/components/ProjectIcon";
import { education, experience, interests, profile, skillGroups } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "About",
  description: `About ${profile.name}: background, skills, education and interests.`,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-16 pt-32 md:pt-40">
      <SectionHeading
        eyebrow="About"
        title="Background, skills, and engineering focus"
        text={profile.intro}
      />

      {/* Bio + quick facts */}
      <div className="mt-10 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <SpotlightCard className="h-full">
            <div className="space-y-4 p-6 text-sm leading-relaxed text-zinc-700 md:p-7 md:text-base">
              <p>
                I&apos;m <span className="font-semibold text-zinc-900">{profile.name}</span>, a{" "}
                <span className="font-semibold text-[#0071e3]">Software Developer at {profile.company}</span>, where I
                build cross-platform mobile apps, WhatsApp-driven commerce portals, and real-time systems.
              </p>
              <p>
                I work across React Native, TypeScript, React.js, Vue.js, and Node.js. My focus is owning the full
                delivery path: type-safe order flows, resilient Socket.io and MQTT connections, Razorpay UPI payments,
                and CI/CD pipelines that ship reliably to Google Play, Apple App Store, and AWS Amplify.
              </p>
              <p>
                I started in 2022 as a software developer trainee, moved through frontend engineering roles, and now
                deliver end-to-end mobile and web products. I hold a B.Tech in Mechanical Engineering.
              </p>
            </div>
          </SpotlightCard>
        </Reveal>

        <Reveal delay={0.08}>
          <SpotlightCard className="h-full">
            <div className="space-y-5 p-6 md:p-7">
              <div className="flex items-start gap-3">
                <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-[#0071e3]" />
                <div>
                  <p className="font-mono text-xs text-zinc-500">Current role</p>
                  <p className="mt-0.5 text-sm font-semibold text-zinc-900">
                    {experience[0].role}, {profile.company}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-[#0071e3]" />
                <div>
                  <p className="font-mono text-xs text-zinc-500">Education</p>
                  <p className="mt-0.5 text-sm font-semibold text-zinc-900">{education.degree}</p>
                  <p className="mt-0.5 text-xs text-zinc-600">
                    {education.school} · {education.score}
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0071e3]" />
                <div>
                  <p className="font-mono text-xs text-zinc-500">Location</p>
                  <p className="mt-0.5 text-sm font-semibold text-zinc-900">{profile.location}</p>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>

      {/* Skills */}
      <div className="mt-20">
        <SectionHeading eyebrow="Technical skills" title="Tools and technologies" />
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, i) => (
            <Reveal key={g.title} delay={(i % 3) * 0.05} className="h-full">
              <SpotlightCard className="h-full">
                <div className="p-6">
                  <h3 className="text-sm font-semibold text-zinc-900">{g.title}</h3>
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {g.items.map((it) => (
                      <span key={it} className="chip">
                        {it}
                      </span>
                    ))}
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Interests */}
      <div className="mt-20">
        <SectionHeading eyebrow="Outside work" title="Interests" />
        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {interests.map((it, i) => (
            <Reveal key={it.label} delay={i * 0.06} className="h-full">
              <SpotlightCard className="h-full">
                <div className="flex items-center gap-3.5 p-5">
                  <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-white/80 bg-white/75 text-[#0071e3] shadow-sm">
                    <ProjectIcon name={it.icon} className="h-4 w-4" />
                  </div>
                  <p className="text-sm font-medium text-zinc-800">{it.label}</p>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
