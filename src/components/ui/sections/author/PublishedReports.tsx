import { ChevronRight } from "lucide-react";

type Report = {
  title: string;
  category: string;
  href?: string;
};

type Props = {
  title?: string;
  reports?: Report[];
};

function PublishedReports({
  title = "Published Reports",
  reports = [
    {
      title:
        "Blockchain Reinforcement Model: Dias, Stelik and Orlikie – Growth Analysis Report and Forecast Trend (2008-2023)",
      category: "Market Analysis",
    },
    {
      title:
        "Exotic Confectioneries in India and Europe and Overall Care Permafilters",
      category: "Industry Research",
    },
    {
      title: "FMCG and ERP: A Comprehensive Outlook",
      category: "Technology Integration",
    },
    {
      title:
        "FMCG Acid IT Sustainable Polymer Development and Renewable Materials",
      category: "Sustainability Report",
    },
    {
      title:
        "Essential Applications of Formic and Perchloric in Modern Manufacturing",
      category: "Technical Paper",
    },
    {
      title:
        "FMCG Acid Fertilizers Trends Driving Global Rise Wave of Supply Chains",
      category: "Supply Chain Analysis",
    },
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

        {/* Right — Reports list */}
        <div className="md:col-span-8 lg:col-span-9 max-w-3xl">
          <div className="space-y-4">
            {reports.map((report, idx) => (
              <div
                key={idx}
                className="flex items-baseline justify-between gap-4 px-5 py-5 rounded-[4px] border-[0.8px] border-[#E5E7EB] bg-[#F9FAFB] cursor-pointer group"
              >
                <div className="space-y-1">
                  <p className="font-heading text-[18px] font-medium leading-[28px] text-[#8200DB] group-hover:underline">
                    {report.title}
                  </p>
                  <p className="text-[14px] text-[#6A7282] leading-[20px]">
                    {report.category}
                  </p>
                </div>
                <ChevronRight
                  size={20}
                  className="text-gray-6 translate-y-1.5 flex-shrink-0 group-hover:text-purple-1 transition-colors"
                />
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

export default PublishedReports;
