"use client";
import React, { useState } from "react";

interface Step {
  title: string;
  description?: string[];
}

type Props = {
  ref?: React.Ref<HTMLDivElement | null>;
};

const steps: Step[] = [
  {
    title: "Select Your License Type",
    description: [
      "Review the available license options and choose the one that best fits your needs. Different licenses offer varying levels of access and usage rights, so make sure to pick the one that aligns with your requirements.",
      "If you're unsure which license is right for you, feel free to contact us for assistance.",
    ],
  },
  {
    title: "Click Buy Now",
    description: [
      "Once you've selected your desired report and license, click the 'Buy Now' button. This will add the report to your cart. You will be directed to the registration page where you'll provide the necessary information to complete the purchase.",
      "You'll have the chance to review your order and make adjustments, including updating your license or quantity, before proceeding to the next step.",
    ],
  },
  {
    title: "Complete Registration",
    description: [
      "Enter your details for registration. This will include your name, email address, and any other necessary information. Creating an account allows you to easily manage your orders and gain access to future purchases or reports.",
      "If you already have an account with us, simply log in to streamline the process.",
    ],
  },
  {
    title: "Choose Your Payment Method",
    description: [
      "Select from a variety of secure payment options, including credit/debit cards, PayPal, or other available gateways. We ensure that all transactions are encrypted and processed securely.",
      "After selecting your payment method, you will be redirected to a secure checkout page to complete your transaction.",
    ],
  },
  {
    title: "Confirm Your Purchase",
    description: [
      "Once your payment is processed, you will receive an order confirmation email from sales@procurementresource.com confirming the dedicated project manger and delivery timelines.",
      // "If you're unsure which license is right for you, feel free to contact us for assistance.",
    ],
  },
  {
    title: "Access Your Report",
    description: [
      "The report will be delivered to you by the project manager within the specified timeline.",
      "If you encounter any issues accessing your report, project manager would remain connected throughout the length of the project. The team shall assist you with post purchase analyst support for any queries or concerns from the deliverable (within the remit of the agreed scope of work).",
    ],
  },
];

function OrderReport({ ref }: Props) {
  const [openStep, setOpenStep] = useState<number | null>(0);
  return (
    <>
      <section ref={ref} className="order-report-section scroll-m-[140px]">
        <div className="or-container bg-gray-1 stn-pad-x md:py-12 py-6">
          <div className="or-header mb-4">
            {/* <h2 className="stn-h2 font-normal! text-purple-1">
              How to Order Your Report?
            </h2> */}
            <p className="stn-h2 font-normal! text-purple-1 font-heading">
              How to Order Your Report?
            </p>
            
          </div>
          <div className="space-y-4">
            {steps.map((step, idx) => (
              <div key={idx} className="border border-gray-200 rounded-md">
                <button
                  className={`flex flex-col w-full text-left transition-colors duration-200 bg-white rounded-xl ${
                    openStep === idx ? "" : ""
                  }`}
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
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default OrderReport;
