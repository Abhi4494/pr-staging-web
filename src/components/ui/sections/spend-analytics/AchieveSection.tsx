import ImageComp from "../../common/defaults/ImageComp";

interface ContentCardProps {
  titleLabel: {
    range: string;
    text: string;
  };
  subTitleLabel: string;
  className?: string;
}

const style = {
  boxShadow: "0 0 6.2px 0 rgba(0, 0, 0, 0.06)",
  backdropFilter: "blur(2px)",
};

function ContentCard(props: ContentCardProps) {
  const {
    titleLabel: { range, text },
    subTitleLabel,
    className,
  } = props;
  return (
    <div
      className={`px-3 py-4 flex flex-col gap-3 rounded-xl ${
        className !== undefined
          ? `absolute bg-white/90 ${className}`
          : "relative bg-white/73 border border-gray-4"
      }`}
      style={className !== undefined ? undefined : style}
    >
      <div className="font-semibold text-purple-3 space-x-2 ">
        <span className="max-[374px]:text-xl text-3xl lg:text-4xl xl:text-[44px]">{range}</span>
        <span>{text}</span>
      </div>
      <div className="text-black-2">{subTitleLabel}</div>
    </div>
  );
}

function AchieveSection() {
  const style = {
    background: "linear-gradient(135deg, #F5EBFF 0%, #FFF 50%, #D8E9FF 100%)",
  };

  const h2Style = {
    background: "linear-gradient(90deg, #2100FF 0%, #AE0DFF 100%)",
    backgroundClip: "text",
    WebkitBackgroundClip: "text", // Fix camelCase
    WebkitTextFillColor: "transparent",
  };

  return (
    <>
      <section className="pt-12 md:pt-14">
        <div className="stn-pad-x py-13 space-y-10" style={style}>
          <div className="text-center space-y-3">
            <h2 className="stn-h2" style={h2Style}>
              Achieve up to 3X Savings
            </h2>
            <p className="text-black-2 text-base lg:text-lg xl:text-2xl">
              Optimize costs, streamline processes, and transform your business
              with data-driven insights
            </p>
          </div>
          <div className="grid mob-lg:grid-cols-1 grid-cols-2 lg:grid-cols-3 gap-4">
            {/* card 1 */}
            <div className="w-full flex flex-col gap-3 xl:gap-8 justify-between">
              <div className="w-full flex flex-col gap-3">
                <ContentCard
                  titleLabel={{
                    range: "95%",
                    text: "Spend Visibility Improved",
                  }}
                  subTitleLabel="Spend captured and categorized "
                />
                <ContentCard
                  titleLabel={{
                    range: "10–15%",
                    text: "Savings Opportunities",
                  }}
                  subTitleLabel="Average cost reduction potential"
                />
              </div>
              <ImageComp
                src={"/spend-analytics/achieve-img-1.webp"}
                width={500}
                height={500}
                alt="	Spend analytics reporting interface for procurement cost control"
                defaultClassName="w-full h-auto rounded-xl"
              />
            </div>

            {/* card 2 */}
            <div className="rounded-xl relative">
              <ContentCard
                className="top-10 min-w-[250px] md:min-w-auto left-[50%] -translate-x-[50%] lg:-right-[45%] lg:translate-x-0"
                titleLabel={{
                  range: "40%",
                  text: "Contract Compliance Boost ",
                }}
                subTitleLabel="Better adherence to agreed terms"
              />
              <ImageComp
                src={"/spend-analytics/achieve-img-2.webp"}
                width={500}
                height={500}
                alt="Spend analytics visualization showing cost optimization opportunities"
                defaultClassName="w-full h-full rounded-xl"
                customImageClassName=" rounded-xl"
              />
              <ContentCard
                className="bottom-10 min-w-[250px] md:min-w-auto left-[50%] -translate-x-[50%] lg:-left-[36%] lg:translate-x-0"
                titleLabel={{ range: "20–30%", text: "Supplier Consolidation" }}
                subTitleLabel="Fewer low-value vendors"
              />
            </div>

            {/* card 3 */}
            <div className="col-span-full lg:col-span-1 w-full flex mob-lg:flex-col flex-row lg:flex-col gap-3 xl:gap-8 justify-between">
              <ImageComp
                src={"/spend-analytics/achieve-img-3.webp"}
                width={500}
                height={500}
                alt="Procurement performance metrics displayed on spend analytics dashboard"
                defaultClassName="w-full h-auto rounded-xl"
                customImageClassName="rounded-xl"
              />
              <div className="w-full flex flex-col gap-3">
                <ContentCard
                  titleLabel={{
                    range: "25%",
                    text: "Tail Spend Control",
                  }}
                  subTitleLabel="Reduction in unmanaged spend"
                />
                <ContentCard
                  titleLabel={{
                    range: "30%",
                    text: "Process Efficiency Gain",
                  }}
                  subTitleLabel="Faster reporting cycles"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default AchieveSection;
