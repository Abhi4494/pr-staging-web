/**
 * Hero banner for the Get in Touch page.
 * Uses Napes-procurement-bg.webp as background and NAPES-Procurement-claight.webp
 * as the right-side image (hidden on smaller screens to avoid overlap).
 */
import Image from "next/image";

export default function Hero() {
  return (
    <section
      className="relative w-full overflow-hidden py-[60px] px-[52px] flex items-center justify-between tab-sm:flex-wrap bg-cover bg-center bg-no-repeat tab-sm:py-[40px] tab-sm:px-[20px]"
      style={{
        backgroundImage:
          "url('/napes-2026-procurement-resource-claight/Napes-procurement-bg.webp')",
      }}
    >
      {/* Left — text content */}
      <div className="relative z-[1] max-w-[480px]">
        {/* Pill badge */}
        {/* <div
          className="inline-flex items-center gap-[7px] rounded-full px-[14px] py-[5px] mb-[18px] text-[11px] font-semibold tracking-[1.2px] uppercase"
          style={{
            background: "rgba(255,255,255,0.14)",
            color: "rgba(255,255,255,0.9)",
          }}
        >
          <div className="w-[6px] h-[6px] rounded-full bg-white" />
          Get in Touch
        </div> */}

        <h1
          className="text-white font-extrabold leading-[1.16] max-w-[480px] mb-[14px]"
          style={{
            fontFamily: "var(--font-lora), serif",
            fontSize: "clamp(26px, 3.2vw, 44px)",
          }}
        >
          Talk to Our Procurement Experts
        </h1>

        <p
          className="text-[15px] leading-[1.7] max-w-[400px] font-light"
          style={{ color: "rgba(255,255,255,0.72)" }}
        >
          Tailored market intelligence, pricing data and supply chain insights
          to power smarter decisions.
        </p>
      </div>

      {/* Right — NAPES logo: beside text on desktop, scales down on tablet, below text aligned right on mobile */}
      <div className="relative z-[1] flex-shrink-0 max-w-[50%] tab-lg:max-w-[40%] tab-sm:max-w-[60%] tab-sm:w-full tab-sm:mt-[20px] tab-sm:ml-auto">
        <Image
          src="/napes-2026-procurement-resource-claight/NAPES-Procurement-claight.webp"
          width={550}
          height={180}
          alt="NAPES x Procurement Resource Claight"
          className="object-contain w-full h-auto"
        />
      </div>
    </section>
  );
}
