/**
 * Footer for the Get in Touch page.
 * Matches HTML exactly: black bg, logo, copyright.
 */
import Image from "next/image";
import Btn from "../../common/Btn";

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
