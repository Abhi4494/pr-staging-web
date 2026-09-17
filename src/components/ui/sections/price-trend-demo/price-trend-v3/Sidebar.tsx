import Link from "next/link";

const CLIENTS = [
  { name: "ITC", url: "https://www.procurementresource.com/_next/image?url=https%3A%2F%2Fadminportal-new.procurementresource.com%2Fuploaded-files%2Fclient%2Fimageurl-1772714195786-46400073-itc.webp&w=384&q=75" },
  { name: "Nestlé", url: "https://www.procurementresource.com/_next/image?url=https%3A%2F%2Fadminportal-new.procurementresource.com%2Fuploaded-files%2Fclient%2Fimageurl-1772714178418-833224923-Nestl%C3%83%C2%A9.webp&w=384&q=75" },
  { name: "GMR", url: "https://www.procurementresource.com/_next/image?url=https%3A%2F%2Fadminportal-new.procurementresource.com%2Fuploaded-files%2Fclient%2Fimageurl-1772714126961-224554219-gmr.webp&w=384&q=75" },
  { name: "Shell", url: "https://www.procurementresource.com/_next/image?url=https%3A%2F%2Fadminportal-new.procurementresource.com%2Fuploaded-files%2Fclient%2FImageUrl-1768198848555-782566071-shell.webp&w=384&q=75" },
  { name: "Veolia", url: "https://www.procurementresource.com/_next/image?url=https%3A%2F%2Fadminportal-new.procurementresource.com%2Fuploaded-files%2Fclient%2FImageUrl-1767689734723-808769960-Veolia.webp&w=384&q=75" },
];

export default function Sidebar() {
  return (
    <aside>
      <div className="sticky top-24 space-y-6">
        <div className="rounded-3xl bg-dark-purple-1 text-white p-7 shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1)]">
          <h2 className="font-bold text-2xl">Need Latest 1,3-Butadiene Prices?</h2>
          <p className="text-purple-lg text-sm leading-7 mt-4">
            Get real-time price assessments, periodic trends, forecasts and price driver
            insights across key global markets.
          </p>
          <Link
            href="#sample"
            className="flex items-center gap-3 font-bold bg-[#F4B942] text-[#141414] rounded-full px-5 py-3 mt-6 hover:opacity-90 transition-opacity w-fit"
          >
            <img
              src="https://www.procurementresource.com/_next/image?url=%2Fprice-trends%2Fexcel_download_green.webp&w=128&q=75"
              alt="Excel"
              className="size-5"
            />
            Get Free Sample Prices
          </Link>
        </div>

        <div className="rounded-2xl bg-white border border-gray-4 p-6">
          <h2 className="font-bold text-xl text-dark-purple-1">Our Clients</h2>
          <div className="grid grid-cols-2 gap-3 mt-5">
            {CLIENTS.map((c) => (
              <div
                key={c.name}
                className="h-16 flex items-center justify-center rounded-lg border border-gray-4 p-2"
              >
                <img src={c.url} alt={c.name} className="w-full max-h-full object-contain" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
