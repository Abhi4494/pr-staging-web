const HELP = [
  { region: "Europe & Africa", phone: "+44 7573 171117", email: "Sales@procurementresource.com" },
  { region: "USA & Canada", phone: "+1 307 363 1045", email: "Sales@procurementresource.com" },
  { region: "APAC", phone: "+91 8850629517", email: "Sales@procurementresource.com" },
];

export default function DemoContact() {
  return (
    <section id="demo" className="mb-16">
      <div className="grid gap-8">
        <div className="relative rounded-3xl overflow-hidden">
          <img
            src="https://www.procurementresource.com/_next/image?url=%2Fcomplexity-reduction%2Fdemo.webp&w=3840&q=75"
            alt="Schedule a demo"
            className="w-full min-h-[420px] object-cover"
          />
          <div className="absolute inset-0 flex items-end p-8 bg-gradient-to-t from-dark-purple-1/80 to-transparent">
            <h2 className="font-bold text-white text-4xl">Schedule A Demo</h2>
          </div>
        </div>

        <div className="rounded-3xl bg-white border border-gray-4 p-8 shadow-[0_1px_3px_rgba(0,0,0,0.1)]">
          <h2 className="font-bold text-2xl text-dark-purple-1">Our Team will be happy to assist you</h2>
          <p className="text-gray-6 mt-2">We are just a text away</p>
          <form className="grid gap-4 mt-6">
            <div className="grid md:grid-cols-2 gap-4">
              <input
                placeholder="Full Name"
                className="rounded-lg border border-gray-4 px-4 py-3 focus:outline-none focus:border-purple-1 transition-colors"
              />
              <input
                placeholder="Business Email"
                className="rounded-lg border border-gray-4 px-4 py-3 focus:outline-none focus:border-purple-1 transition-colors"
              />
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <input
                placeholder="Phone Number"
                className="rounded-lg border border-gray-4 px-4 py-3 focus:outline-none focus:border-purple-1 transition-colors"
              />
              <input
                placeholder="Company Name"
                className="rounded-lg border border-gray-4 px-4 py-3 focus:outline-none focus:border-purple-1 transition-colors"
              />
            </div>
            <textarea
              placeholder="Any Additional Requirements"
              className="rounded-lg border border-gray-4 px-4 py-3 min-h-24 focus:outline-none focus:border-purple-1 transition-colors"
            />
            <div className="rounded-lg border border-dashed border-gray-4 text-sm text-gray-6 p-4">
              Captcha placeholder
            </div>
            <button
              type="submit"
              className="font-semibold bg-purple-1 text-white rounded-lg px-5 py-3 hover:opacity-90 transition-opacity"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>

      <div className="rounded-2xl bg-dark-purple-1 text-white p-8 mt-8">
        <h2 className="font-bold text-2xl">Still Need Help?</h2>
        <div className="grid md:grid-cols-3 gap-4 mt-5">
          {HELP.map((h) => (
            <div key={h.region}>
              <p className="font-semibold">{h.region}</p>
              <p className="text-purple-lg text-sm mt-1">{h.phone}</p>
              <p className="text-purple-lg text-sm">{h.email}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
