"use client";
import React from "react";
import { useRouter } from "next/navigation";
import Btn from "../../common/Btn";

// Thank-you screen shown after a successful (non-purchase, multi-field) form
// submission. Template mirrors PaymentSuccess.tsx so the post-submit experience
// stays visually consistent across payment + form flows.
const ThankYou = () => {
  const router = useRouter();

  // Send the user back to the page they submitted from. Forms reach this page
  // via router.push, so the previous entry is preserved in history. If there's
  // no history (e.g. the page was opened directly), fall back to the homepage.
  const handleGoBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  };

  return (
    <section className="stn-x">
      <div className="flex  stn-pad-x items-center justify-center min-h-screen bg-gray-4 max-[375px]:py-4">
        <div className="text-center border border-gray-4 p-8 max-w-xl mx-auto bg-white shadow-xl rounded-lg">
          <h1 className="md:text-4xl text-2xl font-semibold text-purple-1 mb-4">
            Thank You for Reaching Out!
          </h1>
          <p className="md:text-lg text-base text-black-2 mb-6">
            Your submission has been received. We appreciate you getting in
            touch with us!
          </p>
          <div className="flex justify-center items-center">
            <svg
              className="w-24 h-24 text-green-700 checkmark-circle"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {/* Circle around the checkmark */}
              <circle
                cx="12"
                cy="12"
                r="11"
                stroke="green"
                strokeWidth="1.2"
                fill="none"
                className="circle-animation"
              />
              {/* Checkmark */}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.3"
                d="M5 13l4 4L19 7"
                className="checkmark-animation checkmark-small"
              />
            </svg>
          </div>
          <p className="md:text-lg text-base text-black-2 mt-4">
            Our team will review your request and get back to you soon.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center items-center">
            {/* Go Back — returns to the originating page via browser history */}
            <Btn
              onClick={handleGoBack}
              pressScale={0.97}
              className="w-full sm:w-auto px-6 py-3 text-purple-1 bg-white border border-purple-1 rounded-lg hover:bg-purple-1 hover:text-white transition duration-300"
            >
              Go Back
            </Btn>
            <Btn
              onClick={() => (window.location.href = "/")}
              pressScale={0.97}
              className="w-full sm:w-auto px-6 py-3 text-white bg-purple-1 rounded-lg hover:bg-purple-2 transition duration-300"
            >
              Return to Home
            </Btn>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ThankYou;
