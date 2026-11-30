type Experience = {
  company: string;
  role: string;
};

type Props = {
  title?: string;
  experiences?: Experience[];
};

function PastExperience({
  title = "Past Experience",
  experiences = [
    { company: "Sargent Corporation", role: "Supplier Market Research" },
    { company: "Tata Chemicals Limited", role: "Strategic Business Development" },
    { company: "Diversity India Pvt. Ltd", role: "Market Research & Analysis" },
    { company: "FarmersKitney Andh Pvt. Ltd.", role: "Business Operations" },
    { company: "APL International Ltd.", role: "International Trade" },
    { company: "Colpo Polythern", role: "Industry Specialist" },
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

        {/* Right — Experience list */}
        <div className="md:col-span-8 lg:col-span-8 lg:col-start-4 xl:translate-x-8">
          <div className="space-y-8">
            {experiences.map((exp, idx) => (
              <div key={idx} className="flex items-center gap-5">
                {/* Numbered circle */}
                <div className="w-[48px] h-[48px] rounded-full bg-[#F3E8FF] flex items-center justify-center flex-shrink-0">
                  <span className="font-heading text-[16px] font-normal leading-[24px] text-[#9810FA]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Company & role */}
                <div className="space-y-0.5">
                  <p className="font-heading text-[20px] font-medium leading-[28px] text-[#101828]">
                    {exp.company}
                  </p>
                  <p className="text-[14px] text-[#4A5565] leading-[20px]">
                    {exp.role}
                  </p>
                </div>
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

export default PastExperience;
