import Image from "next/image";
// import "../style.css";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import LinkPendingIndicator from "@/components/ui/common/LinkPendingIndicator";

function WorkWithUs() {
  return (
    <>
      <section className="work-with-us-section" id="work-with-us-sec">
        <div className="ww-section-container">
          <div className="heading-area text-center px-4 mb-4">
            <h2 className="stn-h2 font-medium text-purple-1 ">Work With Us</h2>
            <p className="text-black-2">
              {" "}
              We are proud to be a Great Place to Work Certified!
            </p>
          </div>
          <div className="work-with-us-content-area">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Left Column - Top Card */}
              <div className=" grid grid-cols-1 sm:grid-cols-2">
                <div className="bg-white shadow-sm flex flex-col">
                  <div className="w-full h-1/2">
                    <Image
                      src="/work-with-us-img-1.webp"
                      alt="Team Meeting"
                      width={500}
                      height={300}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col justify-center items-center text-center p-4 h-1/2">
                    <p className="mb-4">
                      Join our team, which is renowned for its diversity, with
                      over 60% of our members being women.
                    </p>
                    <Link
                      href="/careers"
                      className="relative hidden! inline-flex items-center text-purple-1 font-medium link-btn active:scale-[0.97] transition-transform duration-100"
                    >
                      Join Us{" "}
                      <span className="ml-2 bg-purple-1 transition-all p-1">
                        <ChevronRight color={"#fff"} size={18} />
                      </span>
                      <LinkPendingIndicator />
                    </Link>
                  </div>
                </div>

                {/* Left Column - Bottom Card */}
                <div className="bg-white shadow-sm flex flex-col">
                  <div className="w-full sm:order-2 h-1/2">
                    <Image
                      src="/work-with-us-img-2.webp"
                      alt="Training Session"
                      width={500}
                      height={300}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col justify-center items-center text-center p-4 order-1 h-1/2">
                    <p className="mb-4">
                      We prioritize training and offer a supportive environment
                      conducive to everyone&apos;s growth.
                    </p>
                    <Link
                      href="/careers"
                      className="relative hidden! inline-flex items-center text-purple-1 font-medium link-btn active:scale-[0.97] transition-transform duration-100"
                    >
                      Join Us{" "}
                      <span className="ml-2 bg-purple-1 p-1  transition-all">
                        <ChevronRight color="#fff" size={18} />
                      </span>
                      <LinkPendingIndicator />
                    </Link>
                  </div>
                </div>
              </div>

              {/* Right Column - Hero Card */}
              <div className="relative w-full">
                <Image
                  src={"/work-with-us-right-sec.webp"}
                  alt="Career Opportunity"
                  width={900}
                  height={400}
                  className="w-full h-full object-cover rounded min-h-80"
                />
                <div className="absolute inset-0 bg-black-4 flex flex-col justify-center px-8 md:px-16 text-left text-white">
                  <span className="stn-span mb-2">Career Opportunity</span>
                  <h3 className="stn-h3 font-medium mb-2 mob-sm:text-[18px]!">
                    Become A Part Of Our Team!
                  </h3>
                  <p className="text-sm md:text-base ">
                    Collaborate with industry experts, contribute to impactful
                    projects, and grow professionally in an inclusive and
                    supportive environment.
                  </p>
                  <Link
                    href="/careers"
                    className="relative inline-flex hover:underline items-center w-fit rounded-lg mt-4 bg-purple-1 px-4 py-2 text-white font-medium link-btn active:scale-[0.97] transition-transform duration-100"
                  >
                    Join Us{" "}
                    <span className="ml-2 hidden transition-all p-1">
                      <ChevronRight color={"#fff"} size={18} />
                    </span>
                    <LinkPendingIndicator />
                  </Link>

                  {/* Certification Badge */}
                  <div className="absolute top-4 right-4 flex gap-4 mob-sm:hidden">
                    <Image
                      src="/Great_place_work.webp"
                      alt="Great Place to Work badge"
                      width={40}
                      height={40}
                      className="object-contain"
                    />
                    <Image
                      src="/Best_place_work.webp"
                      alt="Best Place to Work fow women badge"
                      width={60}
                      height={40}
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default WorkWithUs;
