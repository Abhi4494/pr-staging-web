import Btn from "../../common/Btn";
// import Icon from "@/components/svgs";
import { Circle } from "lucide-react";

function ContactUsSec() {
  return (
    <section>
      <div className="stn-pad-x space-y-4 mb-[50px]">
        <div className="bg-gray-4 rounded-lg  flex lg:flex-row overflow-hidden">
          <div className="mr-2 relative max-md:hidden w-15 lg:w-27 lg:rotate-45">
            <Circle size={180} strokeWidth={2} color="#0029FF" strokeOpacity={0.1} className="absolute md:max-lg:-top-[15px] md:-right-[20px] lg:right-0" />
          </div>
          <div className="w-full px-4 py-4 flex flex-wrap items-center justify-center max-md:justify-between gap-4 xl:gap-12">
            <p className="font-heading text-purple-1 text-[25px] md:text-[30px] capitalize">
              Looking for a Customize Solution
            </p>
            <Btn
              href={"/contact-us"}
              pressScale={0.97}
              className="px-6 py-3 bg-purple-2 rounded-lg text-white text-[20px] truncate"
            >
              Contact Us
            </Btn>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactUsSec;
