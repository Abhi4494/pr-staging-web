/**
 * Footer for the Get in Touch page.
 * Matches HTML exactly: black bg, PR mark, copyright.
 */
export default function Footer() {
  return (
    <footer className="mt-auto w-full bg-black flex items-center justify-between px-[52px] py-[18px] tab-sm:px-[20px] tab-sm:py-[16px] tab-sm:flex-col tab-sm:gap-[10px]">
      <div className="flex items-center gap-[9px]">
        <div
          className="w-[26px] h-[26px] rounded-[6px] bg-[#7847DC] flex items-center justify-center text-white font-bold text-[10px]"
          style={{ fontFamily: "var(--font-lora), serif" }}
        >
          PR
        </div>
        <span className="text-white text-[13px] font-semibold">Procurement Resource</span>
      </div>
      <span className="text-[#555] text-[12px]">&copy; {new Date().getFullYear()} procurementresource.com &middot; All rights reserved</span>
    </footer>
  );
}
