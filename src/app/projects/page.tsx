import type { Metadata } from "next";
import ProjectsGrid from "@/components/ProjectsGrid";
import SectionHeading from "@/components/SectionHeading";
import { profile } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Projects",
  description: `Projects by ${profile.name}: Wize Underbelly, Delibo Smart Locker Booking, Wize Commerce Platform, KOT Desktop Agent, and personal apps.`,
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-16 pt-32 md:pt-40">
      <SectionHeading
        eyebrow="Projects"
        title="Shipped products and personal builds"
        text="Production mobile and web systems built at Delibo alongside personal cross-platform applications."
      />
      <div className="mt-10">
        <ProjectsGrid />
      </div>
    </div>
  );
}
