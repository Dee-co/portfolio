import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { navLinks, profile } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/70 bg-white/45 backdrop-blur-2xl backdrop-saturate-150">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2.5 text-base font-semibold text-zinc-900">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-[#0071e3] to-sky-500 font-mono text-xs font-bold text-white shadow-sm">
              {profile.initials}
            </span>
            {profile.name}
          </div>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-zinc-600">
            React Native developer building cross-platform mobile apps, real-time systems, and web platforms.
          </p>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">Navigation</p>
          <ul className="mt-3 space-y-2 text-sm text-zinc-600">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-[#0071e3]">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">Contact</p>
          <ul className="mt-3 space-y-2 text-sm text-zinc-600">
            <li>
              <a href={`mailto:${profile.email}`} className="flex items-center gap-2 transition-colors hover:text-[#0071e3]">
                <Mail size={14} /> {profile.email}
              </a>
            </li>
            <li>
              <a href={`tel:${profile.phone.replace(/-/g, "")}`} className="flex items-center gap-2 transition-colors hover:text-[#0071e3]">
                <Phone size={14} /> {profile.phone}
              </a>
            </li>
          </ul>
          <div className="mt-4 flex gap-2.5">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="grid h-9 w-9 place-items-center rounded-full border border-white/80 bg-white/70 text-zinc-700 shadow-sm transition hover:bg-white hover:text-[#0071e3]"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="grid h-9 w-9 place-items-center rounded-full border border-white/80 bg-white/70 text-zinc-700 shadow-sm transition hover:bg-white hover:text-[#0071e3]"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/60 py-5 text-center font-mono text-xs text-zinc-500">
        © {new Date().getFullYear()} {profile.name} · {profile.location}
      </div>
    </footer>
  );
}
