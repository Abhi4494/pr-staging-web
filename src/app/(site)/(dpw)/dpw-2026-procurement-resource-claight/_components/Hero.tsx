/**
 * Hero banner for the DPW landing page.
 *
 * Page-local FORK of @/components/ui/sections/get-in-touch/Hero.tsx
 * (2026-08-19). This is the ONE section that was actually napes-branded, so
 * it is also the one that changed:
 *
 *   OLD (napes):
 *     backgroundImage: "url('/napes-2026-procurement-resource-claight/Napes-procurement-bg.webp')"
 *     <Image src="/napes-2026-procurement-resource-claight/NAPES-Procurement-claight.webp"
 *            alt="NAPES x Procurement Resource Claight" />
 *
 * Both now point at /public/dpw-2026-procurement-resource-claight/.
 *
 * ASSET STATUS (2026-08-19): the real DPW lockup HAS landed — the supplied
 * "Event Email Banners (New LinkedIn Banner) (4).webp" was renamed to the
 * dpw-scoped filename below and dropped in over the placeholder, exactly as
 * this file was set up for (no code change beyond the dimensions). Original
 * download is backed up at dummy/dpw-2026-assets/.
 *
 * The BACKGROUND is still the file inherited from napes — deliberately, and
 * it carries no napes branding: it is an unbranded dark-navy chevron
 * gradient, which is also why the white lockup reads correctly on top of it.
 */
import Image from "next/image";

/**
 * Hero artwork. Filenames mirror the napes originals so any future asset
 * hand-off stays an obvious 1:1 replace.
 */
const ASSETS = {
  /** Full-bleed background behind the headline (unbranded navy chevrons). */
  background: "/dpw-2026-procurement-resource-claight/Dpw-procurement-bg.webp",
  /**
   * Right-hand co-branded lockup: "DPW/AMSTERDAM x Procurement Resource |
   * claight", white artwork on transparency — designed for the dark
   * background above, so it will be INVISIBLE on any light surface.
   */
  logo: "/dpw-2026-procurement-resource-claight/DPW-Procurement-claight.webp",
} as const;

/**
 * Intrinsic pixel size of ASSETS.logo (2518x503, ~5:1).
 *
 * These are NOT render dimensions — the <Image> below is `w-full h-auto`, so
 * the browser only uses this pair to reserve the correct aspect ratio before
 * the file arrives. Getting it right is what keeps this hero at zero CLS.
 * The napes original declared 550x180 (~3:1); leaving that in place with the
 * new 5:1 file would have reserved a box ~1.6x too tall and collapsed it on
 * load. If the artwork is ever re-exported at a different size, update these.
 */
const LOGO_WIDTH = 2518;
const LOGO_HEIGHT = 503;

export default function Hero() {
  return (
    <section
      className="relative w-full overflow-hidden py-[60px] px-[52px] flex items-center justify-between tab-sm:flex-wrap bg-cover bg-center bg-no-repeat tab-sm:py-[40px] tab-sm:px-[20px]"
      style={{
        backgroundImage: `url('${ASSETS.background}')`,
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

      {/* Right — DPW logo: beside text on desktop, scales down on tablet, below text aligned right on mobile */}
      <div className="relative z-[1] flex-shrink-0 max-w-[50%] tab-lg:max-w-[40%] tab-sm:max-w-[60%] tab-sm:w-full tab-sm:mt-[20px] tab-sm:ml-auto">
        <Image
          src={ASSETS.logo}
          // OLD (napes placeholder): width={550} height={180} — see LOGO_WIDTH note.
          width={LOGO_WIDTH}
          height={LOGO_HEIGHT}
          // OLD (napes): alt="NAPES x Procurement Resource Claight"
          alt="DPW Amsterdam x Procurement Resource Claight"
          className="object-contain w-full h-auto"
        />
      </div>
    </section>
  );
}
