/**
 * Footer for the DPW landing page.
 * Matches HTML exactly: black bg, logo, copyright.
 *
 * Page-local FORK of @/components/ui/sections/get-in-touch/Footer.tsx
 * (2026-08-19). Byte-identical to the original at fork time — nothing here
 * was napes-branded.
 */
import Image from "next/image";
import Btn from "@/components/ui/common/Btn";

export default function Footer() {
  return (
    <footer className="mt-auto w-full bg-black flex items-center justify-between px-[52px] py-[18px] tab-sm:px-[20px] tab-sm:py-[16px] tab-sm:flex-col tab-sm:gap-[10px]">
      <Btn href="/" pressScale={0.97}>
        <Image
          // src="/pr_claight_logo.webp"
          src="/pr_claight_logo_v2.webp"
          width={160}
          height={28}
          alt="Procurement Resource Logo"
          className="object-contain brightness-0 invert"
        />
      </Btn>
      <span className="text-[#555] text-[12px]">&copy; {new Date().getFullYear()} procurementresource.com &middot; All rights reserved</span>
    </footer>
  );
}
