"use client";
import Link from "next/link";
import Image from "next/image";
import React, { useState } from "react";
import { handleNotify } from "@/utils/helpers";
import { fetchQuickFormAPI } from "@/lib/forms/api";

const CommodityNewsletter = () => {
  const customNewsLetter = [
    "Fortnightly snapshots of key commodity price movements.",
    "Commentaries on feedstock trends and market shifts.",
    "Signals on cost pressures that matter for sourcing teams.",
    "Stay subscribed to keep up with the latest procurement-relevant updates.",
  ];

  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleEmailSubmission() {
    setLoading(true);
    try {
      const response = await fetchQuickFormAPI("newsletter", {
        email,
        type: "",
      });
      if (response.statusCode === 200) {
        // alert("Subscribed successfully!");
        handleNotify({ type: "success", message: "Subscribed successfully!" });
      } else {
      }
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "Some Error Occured!!! Try Again Later.";
      // alert(message);
      handleNotify({ type: "error", message });
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="commodity-newsletter-section xl:py-10">
      <div className="section-container flex justify-center">
        <div className="bg-gray-1 rounded-xl border border-gray-4 flex flex-col lg:flex-row xl:gap-30 lg:justify-between items-center mob-lg:m-4 lg:min-w-[900px]">
          {/* Left Section */}
          <div className=" p-5 md:p-9 tab-sm:p-4 lg:order-1 order-2">
            <h2 className="md:text-[30px] text-[25px] text-purple-1 mb-4">
              Commodity Newsletter
            </h2>
            <ul className="space-y-2 mb-6 text-black-1 text-sm">
              {customNewsLetter.map((item, index) => (
                <li key={index}>
                  <Link
                    onClick={(e) => e.preventDefault()}
                    href={"/"}
                    className="block md:w-max cursor-auto"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="flex items-center px-4 overflow-hidden bg-white rounded-[40px] max-w-md placeholder:text-black-2">
              <input
                type="email"
                placeholder="Enter Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-grow tab-sm:w-full tab-sm:text-xs py-3 focus:outline-none"
              />
              <button
                disabled={loading}
                className={`bg-purple-3 border border-purple-1 text-white px-4 py-1.5 text-sm rounded-[40px] font-medium hover:bg-purple-1 transition-all ${
                  loading ? "animate-pulse" : ""
                }`}
                onClick={handleEmailSubmission}
              >
                {loading ? "Submitting..." : "Subscribe"}
              </button>
            </div>
          </div>

          {/* Right Section */}
          <div className="xl:min-w-[257px] w-full relative  lg:h-full h-[50%] lg:order-2 order-1">
            <Image
              src={"/commodity-sec-img.webp"}
              width={300}
              height={300}
              alt={"commodity new letter"}
              className="w-full h-full rounded-r-xl tab-md:rounded-t-xl"
            />
            <div className="absolute bottom-10 left-10 text-white underline underline-offset-4">
              <Link
                // onClick={(e) => e.preventDefault()}
                href={"/newsletter"}
                // className="text-gray-400 cursor-not-allowed"
              >
                View All Editions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CommodityNewsletter;
