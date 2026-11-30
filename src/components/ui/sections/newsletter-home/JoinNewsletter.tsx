"use client";
import { useState } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";
import { handleNotify } from "@/utils/helpers";
import { fetchQuickFormAPI } from "@/lib/forms/api";
import Btn from "../../common/Btn";
const newsletterOptions = ["All", "Commodity Newsletter", "ESG Newsletter"];

const JoinNewsletter = () => {
  const [selected, setSelected] = useState(newsletterOptions[0]);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubscribe(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await fetchQuickFormAPI("newsletter", {
        email,
        type: selected !== "All" ? selected : "",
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
    <section className="w-full rounded-xl bg-white  flex flex-col md:flex-row items-center justify-between gap-6 relative">
      {/* Content Area */}
      <div className="flex-2 p-4 md:p-7 flex flex-col gap-2">
        <h2 className="stn-h2 text-purple-1">Join Our Newsletter</h2>
        <p className="text-black-1 text-base sm:text-lg">
          Receive fresh articles straight in your inbox, every Friday morning. I
          also share interesting finds from the internet!
        </p>
        {/* Form Row */}
        <form
          onSubmit={handleSubscribe}
          className="flex flex-col sm:flex-row items-center gap-3 mt-3 w-full max-w-2xl"
        >
          {/* Email input */}
          <input
            type="email"
            placeholder="Your Business Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="px-4 py-2 rounded-lg border border-gray-4 w-full flex-1 focus:outline-none focus:border-gray-2 bg-white placeholder:text-gray-6 placeholder:text-base"
          />
          {/* Subscribe Button */}
          <Btn
            type="submit"
            disabled={loading}
            pressScale={0.97}
            className={`${
              loading ? "animate-pulse" : ""
            } bg-purple-1 hover:bg-purple-2 transition px-6 py-2 rounded-lg text-white`}
          >
            {loading ? "Submitting..." : "Subscribe"}
          </Btn>
          {/* Dropdown */}
          <div className="relative w-full sm:w-44">
            <Btn
              type="button"
              pressScale={0.98}
              className={`flex w-full justify-between items-center px-4 py-2 rounded-lg border border-gray-4 bg-white text-black-1 focus:outline-none focus:border-gray-2  truncate`}
              onClick={() => setDropdownOpen((d) => !d)}
            >
              <span className="truncate flex-1">{selected}</span>
              <ChevronDown
                className={` ml-2 flex-shrink-0 text-black-1 transition-transform duration-300 ${dropdownOpen ? "rotate-180" : ""}`}
                size={18}
              />
            </Btn>
            {dropdownOpen && (
              <div className="absolute z-10 left-0 mt-2 w-full bg-white rounded-lg shadow-lg border border-gray-4 overflow-hidden">
                {newsletterOptions.map((option, idx) => (
                  <Btn
                    key={option}
                    type="button"
                    pressScale={0.98}
                    dim
                    className={`block w-full text-left px-4 py-2 transition
                      ${idx !== newsletterOptions.length - 1 ? "border-b border-gray-200" : ""}
                      ${option === "All" ? "text-purple-1 bg-[#F7F8FC] font-medium" : "text-black"}
                      hover:bg-gray-50`}
                    onClick={() => {
                      setSelected(option);
                      setDropdownOpen(false);
                    }}
                  >
                    {option}
                  </Btn>
                ))}
              </div>
            )}
          </div>
        </form>
        <div className="text-xs text-gray-6 mt-2">
          Weekly newsletter only. No spam, unsubscribe at any time.
        </div>
      </div>
      {/* Image Area */}
      <div className="hidden xl:flex xl:flex-1 justify-end items-center">
        <Image
          src="/newsletter/mail.webp"
          alt="Newsletter Envelope"
          width={280}
          height={185}
          className="w-auto object-contain"
          priority
        />
      </div>
    </section>
  );
};

export default JoinNewsletter;
