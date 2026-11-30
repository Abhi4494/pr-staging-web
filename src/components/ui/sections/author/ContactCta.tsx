import { ArrowRight } from "lucide-react";
import Btn from "../../common/Btn";

type Props = {
  title?: string;
  description?: string;
  buttonText?: string;
  buttonHref?: string;
};

function ContactCta({
  title = "Contact Us",
  description = "We're here to help answer any questions about our products and services.",
  buttonText = "Get in touch",
  buttonHref = "/contact-us",
}: Props) {
  return (
    <section
      className="border-t-[0.8px] border-[#E5E7EB] py-[60px] md:py-[80px]"
      style={{ background: "linear-gradient(135deg, #F3E8FF 0%, #E0E7FF 100%)" }}
    >
      <div className="stn-pad-x flex flex-col items-center text-center">
        <h2 className="font-heading text-[40px] font-medium leading-[60px] text-black">
          {title}
        </h2>
        <p className="text-[20px] text-[#364153] leading-[28px] mt-[11px]">
          {description}
        </p>
        <Btn
          href={buttonHref}
          pressScale={0.97}
          className="mt-[46px] inline-flex items-center gap-2 bg-[#9810FA] text-white text-[16px] font-medium leading-[24px] px-10 py-3.5 rounded-[12px] hover:bg-[#8200DB] transition-colors"
        >
          {buttonText} <ArrowRight size={18} />
        </Btn>
      </div>
    </section>
  );
}

export default ContactCta;
