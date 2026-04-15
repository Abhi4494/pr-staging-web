type Props = {
  title?: string;
  items?: string[];
};

function AreasOfExpertise({
  title = "Areas of Expertise",
  items = [
    "B2B relationship and customer journey analysis",
    "Revenue growth strategy and P&L management",
    "New product development & innovation",
    "Marketing strategy and effectiveness",
    "Merchandise management & retail excellence",
    "Procurement and supply chain strategies",
    "Supplier authentication and consortiums",
    "Blockchain for transparency and enhanced research efficiencies",
  ],
}: Props) {
  return (
    <section className="stn-pad-x pt-[40px] md:pt-[60px] pb-0">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
        {/* Left — Title with accent bar */}
        <div className="md:col-span-4 lg:col-span-3">
          <div className="w-[80px] h-[4px] bg-[#9810FA] mb-2" />
          <h2 className="font-heading text-[36px] font-medium leading-[40px] text-[#101828]">
            {title}
          </h2>
        </div>

        {/* Right — 2-column bullet list */}
        <div className="md:col-span-8 lg:col-span-9">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
            {items.map((text, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <span className="mt-[8px] w-[8px] h-[8px] bg-[#9810FA] flex-shrink-0" />
                <p className="text-base text-[#364153] leading-[26px]">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom divider */}
      <hr className="mt-[40px] md:mt-[60px] border-gray-4" />
    </section>
  );
}

export default AreasOfExpertise;
