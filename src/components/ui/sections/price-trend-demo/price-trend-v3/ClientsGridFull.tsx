const CLIENTS = [
  { name: "ITC", url: "https://www.procurementresource.com/_next/image?url=https%3A%2F%2Fadminportal-new.procurementresource.com%2Fuploaded-files%2Fclient%2Fimageurl-1772714195786-46400073-itc.webp&w=384&q=75" },
  { name: "Nestlé", url: "https://www.procurementresource.com/_next/image?url=https%3A%2F%2Fadminportal-new.procurementresource.com%2Fuploaded-files%2Fclient%2Fimageurl-1772714178418-833224923-Nestl%C3%83%C2%A9.webp&w=384&q=75" },
  { name: "GMR", url: "https://www.procurementresource.com/_next/image?url=https%3A%2F%2Fadminportal-new.procurementresource.com%2Fuploaded-files%2Fclient%2Fimageurl-1772714126961-224554219-gmr.webp&w=384&q=75" },
  { name: "Shell", url: "https://www.procurementresource.com/_next/image?url=https%3A%2F%2Fadminportal-new.procurementresource.com%2Fuploaded-files%2Fclient%2FImageUrl-1768198848555-782566071-shell.webp&w=384&q=75" },
  { name: "Veolia", url: "https://www.procurementresource.com/_next/image?url=https%3A%2F%2Fadminportal-new.procurementresource.com%2Fuploaded-files%2Fclient%2FImageUrl-1767689734723-808769960-Veolia.webp&w=384&q=75" },
];

export default function ClientsGridFull() {
  return (
    <section className="bg-gradient-to-r from-purple-1 to-dark-purple-1 px-6 md:px-12 py-16">
      <div className="max-w-[1400px] mx-auto">
        <h2 className="font-bold text-white text-3xl">Our Clients</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-5 mt-8">
          {CLIENTS.map((c) => (
            <div key={c.name} className="h-24 flex items-center justify-center rounded-xl bg-white p-4">
              <img src={c.url} alt={c.name} className="w-full max-h-full object-contain" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
