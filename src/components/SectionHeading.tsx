import Reveal from "./Reveal";

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  text?: string;
  align?: "left" | "center";
};

export default function SectionHeading({ eyebrow, title, text, align = "left" }: Props) {
  return (
    <Reveal className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#0071e3]">{eyebrow}</p>
      <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-zinc-900 md:text-3xl">{title}</h2>
      {text && <p className="mt-3 text-base leading-relaxed text-zinc-600">{text}</p>}
    </Reveal>
  );
}
