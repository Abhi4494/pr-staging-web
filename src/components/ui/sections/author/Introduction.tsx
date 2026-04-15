type Props = {
  title?: string;
  paragraphs?: string[];
};

function AuthorIntroduction({
  title = "Introduction",
  paragraphs = [
    "With over two decades of experience across market research, sales management, and business strategy, Vishal Ranjan is a dynamic professional combining analytical excellence with customer-centric innovation that drives organizational growth.",
    "Vishal's leadership journey spans multiple industries, including processed food, chemicals, retail, and international business, where he has consistently leveraged supply chain insights to enhance efficiency and customer satisfaction. His tenure includes anchoring a 45% CAGR in his highest business line for two successive years and driving cross-functional alignment through actionable market insights.",
    "He is passionate about bridging traditional business models with cutting-edge technology—inspiring supply chain, e-commerce, and believing customer-centric innovations that align with evolving market trends—all while upholding quality standards.",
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

        {/* Right — Paragraphs */}
        <div className="md:col-span-8 lg:col-span-9 space-y-6">
          {paragraphs.map((text, idx) => (
            <p key={idx} className="text-base text-[#364153] leading-[26px]">
              {text}
            </p>
          ))}
        </div>
      </div>

      {/* Bottom divider */}
      <hr className="mt-[40px] md:mt-[60px] border-gray-4" />
    </section>
  );
}

export default AuthorIntroduction;
