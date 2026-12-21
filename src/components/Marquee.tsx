import { techMarquee } from "@/data/portfolio";

export default function Marquee() {
  const items = [...techMarquee, ...techMarquee];
  return (
    <div
      aria-label="Technologies I work with"
      className="group relative overflow-hidden border-y border-white/75 bg-white/40 py-4 backdrop-blur-xl [mask-image:linear-gradient(to_right,transparent,#000_10%,#000_90%,transparent)]"
    >
      <div className="flex w-max animate-marquee gap-8 whitespace-nowrap group-hover:[animation-play-state:paused]">
        {items.map((t, i) => (
          <span
            key={`${t}-${i}`}
            className="flex items-center gap-8 font-mono text-xs font-medium text-zinc-700 transition-colors hover:text-[#0071e3]"
          >
            {t}
            <span aria-hidden className="h-1 w-1 rounded-full bg-[#0071e3]/50" />
          </span>
        ))}
      </div>
    </div>
  );
}
