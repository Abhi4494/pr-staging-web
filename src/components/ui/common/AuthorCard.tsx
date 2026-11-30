/**
 * AuthorCard Component
 *
 * Displays an author profile card with avatar, name, designation,
 * short bio, a "Read Full Bio" CTA, and optional LinkedIn link.
 *
 * Used across blog detail pages, newsletter pages, and author listings.
 *
 * Props:
 *   - name: Author's full name (displayed as heading)
 *   - designation: Role/title shown below the name (e.g., "Partner · Market Analyst")
 *   - bio: Short description/paragraph about the author
 *   - image: URL path for the author's profile photo
 *   - linkedinUrl: Optional LinkedIn profile URL
 *   - profileUrl: URL for the "Read Full Bio" link
 *   - isVerified: Shows a yellow verified/star badge on the avatar (default: true)
 *   - nameTag: HTML element the author name renders as (default: "h3");
 *       polymorphic so a caller can switch it back to "p" or any other tag.
 */

import React from "react";
// import Image from "next/image";
import Btn from "./Btn";
import { ArrowRight } from "lucide-react";
import ImageComp from "./defaults/ImageComp";

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */

interface AuthorCardProps {
  /** Author's full name */
  name: string;
  /** Role or title, e.g. "Partner · Market Analyst" */
  designation: string;
  /** Short biography paragraph */
  bio: string;
  /** Profile image path (relative to /public or absolute URL) */
  image: string;

  /** Optional fallback image if the main image fails to load */
  fallbackImage?: string;

  /** Optional LinkedIn profile URL */
  linkedinUrl?: string;
  /** URL for "Read Full Bio" CTA */
  profileUrl: string;
  /** Override for the button label on the Read Full Bio CTA */
  readFullBioLabel?: string;
  /** Whether to show the verified/star badge on the avatar (default: true) */
  isVerified?: boolean;
  /** Article classname */
  articleClassName?: string;
  /** Show the Tilted decorative rectangle */
  showTiltedDecor?: boolean;
  /**
   * Element the author NAME renders as (2026-06-17, user request). Defaults to
   * `"h3"` — the name now reads as a heading for the card rather than a bare
   * paragraph. Kept POLYMORPHIC (typed `React.ElementType`, not a fixed tag) so
   * it can be reversed to `"p"` — or set to any other tag — from the call site
   * WITHOUT touching this component. Styling is class-driven (see the name
   * element below), so the visual is identical across tags; only the semantics
   * / document outline change.
   */
  nameTag?: React.ElementType;
}

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

const AuthorCard = ({
  name,
  designation,
  bio,
  image,
  fallbackImage = "/generic_user_icon.webp",
  linkedinUrl,
  profileUrl,
  readFullBioLabel,
  isVerified = false,
  articleClassName = "",
  showTiltedDecor = true,
  // Default the name to an <h3>. Renamed to a Capitalized local (`NameTag`) so
  // JSX treats it as a component/host-element tag rather than a literal string.
  nameTag: NameTag = "h3",
}: AuthorCardProps) => {
  return (
    // <section className="relative">
    // Was <section> per card — semantically wrong: an author bio is a
    // self-contained, independently distributable unit, which is exactly what
    // <article> is for. The single outer landmark now lives on AuthorsSection's
    // wrapper <section> (see AuthorsSection.tsx). Changed 2026-05-20.
    <article className={articleClassName}>
      <div className="max-w-6xl mx-auto">
        <div className="relative overflow-hidden rounded-xl bg-white border border-gray-4 shadow-[1px_2px_8px_0px_rgba(218,218,218,0.25)] py-8 xl:py-10 px-9 tab-sm:p-6 tab-sm:px-5">
          {/* Tilted decorative rectangle */}
          {showTiltedDecor && (
            <div
              className="absolute top-[-30%] right-[-5%] w-[450px] h-[250px] rounded-xl border border-gray-4 pointer-events-none rotate-[25deg] tab-sm:w-[280px] tab-sm:h-[220px] tab-sm:top-[-20%] tab-sm:right-[-10%]"
              style={{
                background:
                  "linear-gradient(43deg, #FFF 47.53%, #EFF2FF 125.98%)",
              }}
              aria-hidden="true"
            />
          )}
          <div
            className="absolute top-0 left-0 p-8 px-9 tab-sm:p-6 tab-sm:px-5 w-[200px] h-full rounded-xl  pointer-events-none"
            style={{
              background:
                "linear-gradient(295deg, #FFF 42.21%, #EBE8FF 77.69%)",
            }}
            aria-hidden="true"
          />

          <div className="relative flex items-start gap-7 tab-sm:flex-col tab-sm:items-center tab-sm:text-center tab-sm:gap-5">
            {/* ---- Avatar Section ---- */}
            <div className="relative shrink-0">
              {/* Gradient container behind avatar */}
              <div className="w-[150px] h-[150px] rounded-xl flex items-center justify-center tab-sm:w-[120px] tab-sm:h-[120px]">
                {/* Circular avatar image */}
                {/* <div className="w-[140px] h-[140px] rounded-full bg-white border-[2.6px] border-white shadow-[0_8px_16px_-4px_rgba(0,0,0,0.25)] overflow-hidden tab-sm:w-[95px] tab-sm:h-[95px]"> */}
                <div className="w-[140px] h-[140px] rounded-full border-[2.6px] border-white bg-transparent shadow-[0_8.132px_16.264px_-3.903px_rgba(0,0,0,0.25)] overflow-hidden tab-sm:w-[95px] tab-sm:h-[95px]">
                  <div
                    className="w-full h-full rounded-full"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(120, 71, 220, 0.20) 0%, rgba(0, 0, 0, 0.00) 100%)",
                    }}
                  >
                    <ImageComp
                      src={image}
                      fallbackSrc={fallbackImage}
                      alt={`${name} profile photo`}
                      width={150}
                      height={150}
                      customImageClassName="w-full h-full p-2 object-cover rounded-full text-xs text-gray-500"
                    />
                  </div>
                </div>
              </div>
              {isVerified && (
                <span
                  className="absolute bottom-3 right-3 flex items-center justify-center w-7 h-7 rounded-full border-[1.301px] border-white bg-[#FFD700] shadow-[0_6.506px_8.132px_-1.626px_rgba(0,0,0,0.10),0_2.602px_3.253px_-1.952px_rgba(0,0,0,0.10)]"
                  // a11y (2026-07-13): aria-label is prohibited on a plain
                  // <span> (no role) — axe "aria-prohibited-attr" (serious).
                  // role="img" makes this a labelled graphic (the star SVG is
                  // its picture), so "Verified author" is announced correctly.
                  // The inner SVG stays aria-hidden by default (decorative).
                  role="img"
                  aria-label="Verified author"
                >
                  {/* Verified star (2026-06-04 — design-spec SVG supplied by
                      user). Rounded 5-point star, 16×16 viewBox, white fill on
                      the #FFD700 disc above.
                      OLD (preserved per repo rule "never delete old code"):
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none"
                        xmlns="http://www.w3.org/2000/svg">
                        <path
                          d="M12 2L14.09 8.26L20.18 8.26L15.045 12.24L17.135 18.5L12 14.52L6.865 18.5L8.955 12.24L3.82 8.26L9.91 8.26L12 2Z"
                          fill="white"
                        />
                      </svg> */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                  >
                    <path
                      d="M7.06441 2.28925C7.29861 1.57025 8.31583 1.57025 8.54925 2.28925L9.38456 4.85922C9.4356 5.01573 9.5348 5.15211 9.668 5.24885C9.8012 5.3456 9.96158 5.39776 10.1262 5.39788H12.8289C13.5854 5.39788 13.8992 6.36591 13.2879 6.81089L11.102 8.39878C10.9686 8.4956 10.8692 8.6322 10.8181 8.789C10.7671 8.94579 10.767 9.11472 10.8179 9.27156L11.6532 11.8415C11.8874 12.5605 11.0638 13.1593 10.451 12.7143L8.26508 11.1264C8.13175 11.0296 7.97121 10.9775 7.80644 10.9775C7.64167 10.9775 7.48113 11.0296 7.3478 11.1264L5.16192 12.7143C4.54987 13.1593 3.72705 12.5605 3.96047 11.8415L4.79578 9.27156C4.84666 9.11472 4.84657 8.94579 4.79552 8.789C4.74447 8.6322 4.64509 8.4956 4.51162 8.39878L2.32652 6.81167C1.71526 6.36669 2.02987 5.39866 2.78556 5.39866H5.48746C5.65222 5.3987 5.81276 5.34662 5.94612 5.24986C6.07948 5.15311 6.1788 5.01664 6.22988 4.86L7.06519 2.29003L7.06441 2.28925Z"
                      fill="white"
                    />
                  </svg>
                </span>
              )}
            </div>

            {/* ---- Content Section ---- */}
            <div className="flex-1 min-w-0">
              {/* Author name: Inter 24px/32px, 800 weight, #7847DC.
                  2026-06-17: now a polymorphic element (`NameTag`, default
                  "h3") instead of a hardcoded <p>. The className carries all
                  the visual styling, so an <h3> renders pixel-identical to the
                  prior <p> (Tailwind preflight resets heading margin/size to
                  inherit). Pass `nameTag="p"` to revert.
                  OLD (preserved per repo rule "never delete old code"):
                  <p className="font-body text-2xl font-extrabold text-purple-1 leading-[32px] mb-1 tab-sm:text-[20px]">
                    {name}
                  </p> */}
              <NameTag className="font-body text-2xl font-extrabold text-purple-1 leading-[32px] mb-1 tab-sm:text-[20px]">
                {name}
              </NameTag>

              {/* Designation: Inter 12px/16px, 500 weight, #B49BFF */}
              <p className="flex items-center gap-1.5 text-[12px] font-medium leading-[16px] text-[#B49BFF] mb-3 tab-sm:justify-center">
                <span
                  className="inline-block w-[6px] h-[6px] rounded-full bg-[#B49BFF] shrink-0 line-clamp-2 truncate"
                  aria-hidden="true"
                />
                {designation}
              </p>

              {/* Description: Inter 12px/~19px, 400 weight, #000 */}
              <p className="font-body text-[12px] font-normal leading-[19px] text-black mb-5">
                {bio}
              </p>

              {/* ---- Actions ---- */}
              <div className="flex items-center gap-3 tab-sm:justify-center">
                {/* Button: rounded-[10px], bg #EAEEFE, subtle shadow */}
                {!!profileUrl && (
                  <Btn
                    href={profileUrl}
                    pressScale={0.97}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-[12px] font-semibold leading-[16px] text-[#7847DC] text-center rounded-[10px] bg-[#EAEEFE] shadow-[0_1px_3px_0_rgba(0,0,0,0.10),0_1px_2px_-1px_rgba(0,0,0,0.10)] no-underline whitespace-nowrap transition-all duration-200 hover:shadow-[0_2px_6px_0_rgba(0,0,0,0.15)] hover:brightness-[0.97]"
                  >
                    {readFullBioLabel || "Read Full Bio"} <ArrowRight size={14} aria-hidden="true" />
                  </Btn>
                )}

                {/* LinkedIn icon: 32x32, white fill, #EAEEFE stroke, rx 3.5 */}
                {linkedinUrl && (
                  <Btn
                    href={linkedinUrl}
                    external
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${name} on LinkedIn`}
                    pressScale={0.9}
                    className="inline-flex items-center justify-center no-underline transition-opacity duration-200 hover:opacity-80"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="32"
                      height="32"
                      viewBox="0 0 32 32"
                      fill="none"
                    >
                      <rect
                        x="0.5"
                        y="0.5"
                        width="31"
                        height="31"
                        rx="3.5"
                        fill="white"
                      />
                      <rect
                        x="0.5"
                        y="0.5"
                        width="31"
                        height="31"
                        rx="3.5"
                        stroke="#EAEEFE"
                      />
                      <path
                        d="M11.3606 10C10.5406 10 10 10.56 10 11.3001C10 12.0201 10.5203 12.5995 11.3203 12.5995C12.1803 12.5995 12.7202 12.0201 12.7002 11.3001C12.7002 10.56 12.1806 10 11.3606 10ZM19.0398 13.4402C17.6598 13.4402 16.8201 14.2399 16.4801 14.7999H16.4405L16.3201 13.6202H14.1005C14.1205 14.3802 14.1602 15.2603 14.1602 16.3003V22H16.7198V17.1797C16.7198 16.9397 16.7398 16.7 16.7998 16.52C16.9998 16.04 17.4201 15.5397 18.1201 15.5397C19.0601 15.5397 19.4201 16.28 19.4201 17.3601V22H22V17.0604C22 14.5802 20.7197 13.4402 19.0398 13.4402ZM10.0606 13.6202V22H12.6202V13.6202H10.0606Z"
                        fill="#5E49EC"
                      />
                    </svg>
                  </Btn>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export default AuthorCard;
