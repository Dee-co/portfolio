export default function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-gradient-to-br from-[#e2ebf7] via-[#d7e4f5] to-[#cbdcf2]">
      {/* Richer macOS-inspired ambient mesh so frosted glossy cards refract vivid depth */}
      <div className="animate-drift absolute -left-24 -top-24 h-[560px] w-[560px] rounded-full bg-sky-400/35 blur-[110px]" />
      <div className="animate-drift absolute right-[-8%] top-[8%] h-[520px] w-[520px] rounded-full bg-blue-500/25 blur-[120px] [animation-delay:-6s]" />
      <div className="animate-drift absolute bottom-[-10%] left-[22%] h-[500px] w-[500px] rounded-full bg-cyan-400/30 blur-[120px] [animation-delay:-12s]" />
      <div className="absolute bottom-[18%] right-[10%] h-[380px] w-[380px] rounded-full bg-indigo-400/25 blur-[110px]" />
    </div>
  );
}
