"use client";

import React from "react";
import Counter from "@/components/ui/common/Counter";
import { fetchCounterValues } from "@/lib/common/api";
import { API_COUNTER_TYPE } from "@/types";
import ContactForm from "./ContactForm";
import { useInView } from "react-intersection-observer";
import { round } from "@/utils/helpers";

// 2026-05-06 — V3-port (homepage SSR/Suspense pass).
// `initialCounterValues` lets ServerSections.tsx pre-fetch the counter
// numbers (Reports / Countries / Customers / Subscribers) on the server
// and pass them down. Counter animations still trigger via `inView` on
// the client — only the *data fetch* moves server-side.
type ContactSectionProps = {
  initialCounterValues?: API_COUNTER_TYPE | null;
};

const ContactSection: React.FC<ContactSectionProps> = ({
  initialCounterValues,
}) => {
  const [counterValues, setCounterValues] =
    React.useState<API_COUNTER_TYPE | null>(initialCounterValues ?? null);

  const { ref, inView } = useInView({
    triggerOnce: true, // run only the first time it comes into view
    threshold: 0.1, // how much of it must be visible
  });

  React.useEffect(() => {
    // Skip client fetch when the server wrapper already handed data down.
    // `undefined` = prop omitted (legacy / standalone use → fetch on client);
    // `null`     = server tried + failed (don't retry on client, hide gracefully).
    if (initialCounterValues !== undefined) return;

    fetchCounterValues()
      .then((res) => setCounterValues(res.data))
      .catch((err) => {
        setCounterValues(null);
        return err;
      });
  }, [initialCounterValues]);

  return (
    <>
      <section className="contact-us-section">
        <div className="@container contact-us-container overflow-hidden">
          <div className="bg-contact-us text-white px-6 py-12 md:px-[36px] tab-sm:px-4">
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left Content */}
              <div className="cu-left-section relative">
                <div className="left-blur-effect absolute"></div>
                <div className="relative z-1000">
                  <h2 className="md:text-[30px] tab-sm:text-[25px] font-medium mb-6 leading-snug mb-4">
                    Procurement Resource — Your Gateway to Reliable, Insightful,
                    and Up-to-Date Intelligence
                  </h2>
                  <p className="mb-8 tab-sm:mb-4 text-gray-5">
                    Explore trusted data, research, and market insights designed
                    to support informed sourcing and procurement decisions. Here
                    are a few highlights from our work:
                  </p>

                  <div ref={ref} className="grid grid-cols-2 gap-6 text-left">
                    <div className="flex flex-col bg-black-1/50 lg:min-h-[138px] p-4 lg:space-y-3">
                      {counterValues && (
                        <Counter
                          start={round(counterValues.total_products / 2)}
                          target={counterValues.total_products}
                          duration={1000}
                          content={"+"}
                          className={
                            "lg:text-[43px] md:text-[38px] text-[30px] font-normal"
                          }
                          active={inView}
                        />
                      )}
                      <p
                        className={`text-md opacity-60 ${counterValues ? "mt-1" : "mt-auto"}`}
                      >
                        Reports
                      </p>
                    </div>
                    <div className="flex flex-col bg-black-1/50 lg:min-h-[138px] p-4 lg:space-y-3">
                      {counterValues && (
                        <Counter
                          start={round(counterValues.total_countries / 2)}
                          target={counterValues.total_countries}
                          duration={1000}
                          content={"+"}
                          className={
                            "lg:text-[43px] md:text-[38px] text-[30px]  font-normal"
                          }
                          active={inView}
                        />
                      )}
                      <p
                        className={`text-md opacity-60 ${counterValues ? "mt-1" : "mt-auto"}`}
                      >
                        Countries We Serve
                      </p>
                    </div>
                    <div className="flex flex-col bg-black-1/50 lg:min-h-[138px] p-4 lg:space-y-3">
                      {counterValues && (
                        <Counter
                          start={250}
                          target={counterValues.happy_customers}
                          duration={1000}
                          content={"+"}
                          className={
                            "lg:text-[43px] md:text-[38px] text-[30px]  font-normal"
                          }
                          active={inView}
                        />
                      )}
                      <p
                        className={`text-md opacity-60 ${counterValues ? "mt-1" : "mt-auto"}`}
                      >
                        Industry Expert
                      </p>
                    </div>
                    <div className="flex flex-col bg-black-1/50 lg:min-h-[138px] p-4 lg:space-y-3">
                      {counterValues && (
                        <Counter
                          start={round(counterValues.Subscriptions / 2)}
                          target={counterValues.Subscriptions}
                          duration={1000}
                          content={"+"}
                          className={
                            "lg:text-[43px] md:text-[38px] text-[30px]  font-normal"
                          }
                          active={inView}
                        />
                      )}
                      <p
                        className={`text-md opacity-60 ${counterValues ? "mt-1" : "mt-auto"}`}
                      >
                        Active Subscribers
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Form */}
              <div className="cu-right-section relative h-full xl:mx-10">
                <div className="absolute right-blur-effect"></div>
                <div className="p-6 rounded-md shadow-lg h-full relative ">
                  <h3 className="text-2xl font-medium mb-4">
                    Our Team Is Here to Support You
                  </h3>
                  <p className="text-gray-5 mb-6">
                    Reach out anytime — our team is here to support you with
                    cost models, production cost reports, plant project studies,
                    sourcing intelligence, and benchmarking insights tailored to
                    your needs.{" "}
                  </p>
                  <ContactForm />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default ContactSection;

{
  /* <form className="space-y-4">
  <label htmlFor="Name" className="text-gray-5">
    Name
  </label>
  <input
    type="text"
    id="Name"
    placeholder="Name"
    className="w-full px-4 py-2 rounded-[2px] bg-transparent border border-contact-form-border focus:outline-none focus:ring-2 focus:opacity-100"
  />
  <label htmlFor="email" className="text-gray-5">
    E-Mail
  </label>
  <input
    type="email"
    id="email"
    placeholder="E-mail"
    className="w-full px-4 py-2 rounded-[2px] bg-transparent border border-[#5D5A6E] focus:outline-none focus:ring-2 focus:opacity-100"
  />
  <label htmlFor="Message" className="text-gray-5">
    Message
  </label>
  <textarea
    rows={4}
    id="Message"
    placeholder="Message"
    className="w-full px-4 py-2 rounded-[2px] bg-transparent border border-[#5D5A6E] focus:outline-none focus:ring-2 focus:opacity-100"
  />
  <button
    type="submit"
    className="w-full bg-purple-1 text-white py-2 rounded hover:bg-purple-700 transition duration-200"
  >
    Send Message
  </button>
</form> */
}
