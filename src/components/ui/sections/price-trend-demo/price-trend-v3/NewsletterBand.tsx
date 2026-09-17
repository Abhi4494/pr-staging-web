export default function NewsletterBand() {
  return (
    <section className="bg-[#F0EBFF] px-6 md:px-12 py-10">
      <div className="max-w-[1400px] mx-auto flex flex-wrap items-center justify-between gap-6">
        <h2 className="font-bold text-2xl text-dark-purple-1">
          Get Latest News About Procurement Resource
        </h2>
        <form className="flex gap-3">
          <input
            placeholder="Email address"
            className="rounded-lg bg-white border border-gray-4 px-4 py-3 focus:outline-none focus:border-purple-1 transition-colors"
          />
          <button className="font-semibold bg-purple-1 text-white rounded-lg px-5 py-3 hover:opacity-90 transition-opacity">
            Subscribe for News
          </button>
        </form>
      </div>
    </section>
  );
}
