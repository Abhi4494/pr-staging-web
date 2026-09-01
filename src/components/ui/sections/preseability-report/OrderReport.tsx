"use client";
import React, { useState } from "react";
// Static-words map (2026-06-02): the resolved (API) translation map, threaded
// in as an OPTIONAL prop by the MCR report containers ONLY. Every other caller
// of <OrderReport/> (cost-analysis, preseability-report, PCRPageContainer,
// reports/[slug], the v2 container) renders it with no staticWords → undefined
// → all the `|| "English literal"` fallbacks below fire and the section is
// byte-identical to before. Localized MCR tree passes the API map so each
// heading / step title / step description swaps to its translation.
import type { StaticWords } from "@/lib/mcr/lang";
import Btn from "@/components/ui/common/Btn";

interface Step {
  title: string;
  description?: string[];
}

type Props = {
  ref?: React.Ref<HTMLDivElement | null>;
  // Optional translation map — present only under the MCR localized tree.
  staticWords?: StaticWords;
};

// Step list builder (2026-06-02): was a module-level `const steps`. Promoted to
// a function of `staticWords` so each title/description can resolve its
// translation with the `|| "English"` fallback chain (|| not ?? so null /
// undefined / "" all fall back to English — empty translation = missing, not
// "render blank"). The English literals are kept verbatim as the fallbacks so
// they stay visible to reviewers right at the construction site (no centralized
// EN table — matches the staticWords pattern used across the MCR detail tree).
// EN callers pass no staticWords → `sw?.<key>` is undefined everywhere → the
// exact previous English list is produced.
function buildSteps(sw?: StaticWords): Step[] {
  return [
    {
      title: sw?.select_license_type || "Select Your License Type",
      description: [
        sw?.review_license_options ||
          "Review the available license options and choose the one that best fits your needs. Different licenses offer varying levels of access and usage rights, so make sure to pick the one that aligns with your requirements.",
        sw?.unsure_license_contact ||
          "If you're unsure which license is right for you, feel free to contact us for assistance.",
      ],
    },
    {
      title: sw?.click_buy_now || "Click Buy Now",
      description: [
        sw?.buy_now_registration ||
          "Once you've selected your desired report and license, click the 'Buy Now' button. This will add the report to your cart. You will be directed to the registration page where you'll provide the necessary information to complete the purchase.",
        sw?.review_order_adjustments ||
          "You'll have the chance to review your order and make adjustments, including updating your license or quantity, before proceeding to the next step.",
      ],
    },
    {
      title: sw?.complete_registration || "Complete Registration",
      description: [
        sw?.enter_registration_details ||
          "Enter your details for registration. This will include your name, email address, and any other necessary information. Creating an account allows you to easily manage your orders and gain access to future purchases or reports.",
        sw?.existing_account_login ||
          "If you already have an account with us, simply log in to streamline the process.",
      ],
    },
    {
      title: sw?.choose_payment_method || "Choose Your Payment Method",
      description: [
        sw?.secure_payment_options ||
          "Select from a variety of secure payment options, including credit/debit cards, PayPal, or other available gateways. We ensure that all transactions are encrypted and processed securely.",
        sw?.secure_checkout_redirect ||
          "After selecting your payment method, you will be redirected to a secure checkout page to complete your transaction.",
      ],
    },
    {
      title: sw?.confirm_purchase || "Confirm Your Purchase",
      description: [
        sw?.order_confirmation_email ||
          "Once your payment is processed, you will receive an order confirmation email from sales@procurementresource.com confirming the dedicated project manger and delivery timelines.",
        // "If you're unsure which license is right for you, feel free to contact us for assistance.",
      ],
    },
    {
      title: sw?.access_your_report || "Access Your Report",
      description: [
        sw?.report_delivery_timeline ||
          "The report will be delivered to you by the project manager within the specified timeline.",
        sw?.post_purchase_support ||
          "If you encounter any issues accessing your report, project manager would remain connected throughout the length of the project. The team shall assist you with post purchase analyst support for any queries or concerns from the deliverable (within the remit of the agreed scope of work).",
      ],
    },
  ];
}

function OrderReport({ ref, staticWords }: Props) {
  // Build the (optionally translated) step list once per render. Cheap (6-item
  // array); no need to memoize.
  const steps = buildSteps(staticWords);
  const [openStep, setOpenStep] = useState<number | null>(0);
  return (
    <>
      <section ref={ref} className="order-report-section scroll-m-[140px]">
        <div className="or-container bg-gray-1 stn-pad-x md:py-12 py-6">
          <div className="or-header mb-4">
            {/* <h2 className="stn-h2 font-normal! text-purple-1">
              How to Order Your Report?
            </h2> */}
            {/* OLD (preserved per memory rule "never delete old code"):
                  <p ...>How to Order Your Report?</p>
                Now driven by the API `how_to_order_your_report` static word
                (NOT `how_to_order_report`, which is the AdditionalLinks nav
                link). EN / non-MCR callers pass no staticWords → `||` falls
                back to the English heading. */}
            <p className="stn-h2 font-normal! text-purple-1 font-heading">
              {staticWords?.how_to_order_your_report || "How to Order Your Report?"}
            </p>
            
          </div>
          <div className="space-y-4">
            {steps.map((step, idx) => (
              <div key={idx} className="border border-gray-200 rounded-md">
                <Btn
                  className={`flex flex-col w-full text-left transition-colors duration-200 bg-white rounded-xl ${
                    openStep === idx ? "" : ""
                  }`}
                  pressScale={0.99}
                  onClick={() => setOpenStep(openStep === idx ? null : idx)}
                >
                  <div className="flex items-center p-4 py-2 order-rep-gradient lg:w-1/2">
                    <div className="font-extralight flex-shrink-0 text-purple-4 rounded-full flex items-center justify-center text-2xl md:text-7xl mr-4">
                      {idx + 1}
                    </div>
                    <p className="text-lg lg:text-2x text-black-1 basis-full capitalize">
                      {step.title}
                    </p>
                  </div>
                  {openStep === idx && (
                    <div className="bg-white p-4">
                      {openStep === idx && step.description && (
                        <div className="mt-2 md:gap-4 tab-sm:space-y-2 text-purple-2 bg-white flex max-lg:flex-col">
                          {step.description.map((text, i) => (
                            <p
                              key={i}
                              className=" border border-indigo-100 p-3 rounded-xl"
                            >
                              {text}
                            </p>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </Btn>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default OrderReport;
