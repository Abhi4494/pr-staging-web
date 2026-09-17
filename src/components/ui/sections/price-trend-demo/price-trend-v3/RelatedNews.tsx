const NEWS = [
  {
    title: "Butadiene Rubber Prices in Europe Will Witness an Increase in the range of 2-3 Percent Due to Firm Demand from the Tire Industry",
    image: "https://www.procurementresource.com/_next/image?url=https%3A%2F%2Fadminportal.procurementresource.com%2Fnewsarticles%2Ffiles%2F88828fd7-b039-4d6e-9231-2b98615ac80dezgif.com-gif-maker-(36).webp&w=1080&q=75",
  },
  {
    title: "India Sees a Pre-Festive Rise in Demand for Styrene Butadiene Rubber",
    image: "https://www.procurementresource.com/_next/image?url=https%3A%2F%2Fadminportal.procurementresource.com%2Fnewsarticles%2Ffiles%2Fc95b0434-3772-43aa-8290-41ec1cc3f91eindia-sees-a-prefestive-rise-in-demand-for-styrene-butadiene-rubber1.webp&w=1080&q=75",
  },
];

export default function RelatedNews() {
  return (
    <section className="max-w-[1400px] mx-auto px-6 md:px-12 py-16">
      <h2 className="font-bold text-3xl text-dark-purple-1">Related News</h2>
      <div className="grid md:grid-cols-2 gap-6 mt-6">
        {NEWS.map((item) => (
          <div key={item.title} className="rounded-2xl bg-white border border-gray-4 overflow-hidden">
            <img src={item.image} alt={item.title} className="w-full h-56 object-cover" />
            <h3 className="font-bold p-6">{item.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
