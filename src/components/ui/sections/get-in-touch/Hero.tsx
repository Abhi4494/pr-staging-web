/**
 * Hero banner for the Get in Touch page.
 * Matches HTML exactly: purple bg, decorative circles, pill, h1, subtitle, stat cards.
 */

const STATS = [
  { value: "10K+", label: "Reports" },
  { value: "150+", label: "Industries" },
  { value: "24 hr", label: "Response" },
] as const;

export default function Hero() {
  return (
    <section className="relative w-full bg-[#7847DC] overflow-hidden py-[60px] px-[52px] flex items-center justify-between gap-[32px] tab-sm:py-[40px] tab-sm:px-[20px] a2">
      {/* Decorative circles — exact sizes/positions from HTML */}
      <div className="absolute top-[-100px] right-[-80px] w-[360px] h-[360px] rounded-full bg-white/[0.055] pointer-events-none" />
      <div className="absolute bottom-[-80px] right-[160px] w-[200px] h-[200px] rounded-full bg-white/[0.035] pointer-events-none" />

      {/* Left — text content */}
      <div className="relative z-[1]">
        {/* Pill badge */}
        <div className="inline-flex items-center gap-[7px] rounded-full px-[14px] py-[5px] mb-[18px] text-[11px] font-semibold tracking-[1.2px] uppercase" style={{ background: "rgba(255,255,255,0.14)", color: "rgba(255,255,255,0.9)" }}>
          <div className="w-[6px] h-[6px] rounded-full bg-white" />
          Get in Touch
        </div>

        <h1
          className="text-white font-extrabold leading-[1.16] max-w-[480px] mb-[14px]"
          style={{ fontFamily: "var(--font-lora), serif", fontSize: "clamp(26px, 3.2vw, 44px)" }}
        >
          Talk to Our Procurement Experts
        </h1>

        <p className="text-[15px] leading-[1.7] max-w-[400px] font-light" style={{ color: "rgba(255,255,255,0.72)" }}>
          Tailored market intelligence, pricing data and supply chain insights to power smarter decisions.
        </p>
      </div>

      {/* Right — stat cards (hidden on mobile) */}
      <div className="flex gap-[12px] relative z-[1] tab-sm:hidden">
        {STATS.map((stat) => (
          <div
            key={stat.label}
            className="rounded-[14px] px-[22px] py-[18px] text-center min-w-[100px]"
            style={{ background: "rgba(255,255,255,0.11)", border: "1px solid rgba(255,255,255,0.18)" }}
          >
            <div
              className="text-white text-[24px] font-extrabold leading-none"
              style={{ fontFamily: "var(--font-lora), serif" }}
            >
              {stat.value}
            </div>
            <div className="text-[10.5px] mt-[5px] font-medium tracking-[0.8px] uppercase" style={{ color: "rgba(255,255,255,0.6)" }}>
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
