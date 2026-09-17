export default function AuthorBio() {
  return (
    <section className="mb-16">
      <h2 className="font-bold text-3xl text-dark-purple-1">About the Author</h2>
      <div className="flex items-center gap-6 rounded-2xl bg-white border border-gray-4 p-7 mt-6 shadow-[0_1px_3px_rgba(0,0,0,0.1)]">
        <img
          src="https://www.procurementresource.com/_next/image?url=https%3A%2F%2Fadminportal-new.procurementresource.com%2Fuploaded-files%2Freport-author%2Fprofile_image-1781681463727-129408886-Udeesha-Tomar.jpg&w=384&q=75"
          alt="Udeesha Tomar"
          className="size-28 rounded-full object-cover shrink-0"
        />
        <div>
          <h3 className="font-bold text-xl">Udeesha Tomar</h3>
          <p className="text-purple-1">AVP - Strategy and Solutions</p>
          <p className="text-gray-6 text-sm leading-6 mt-3">
            Leading procurement research solutions across chemicals, materials, and food &amp;
            beverages, with expertise in price forecasting and market analytics.
          </p>
          <div className="flex gap-3 mt-4">
            <button className="font-semibold text-sm bg-purple-1 text-white rounded-lg px-4 py-2 hover:opacity-90 transition-opacity">
              Read Full Bio
            </button>
            <button className="font-semibold text-sm text-purple-1 border border-purple-1 rounded-lg px-4 py-2 hover:bg-gray-1 transition-colors">
              LinkedIn
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
