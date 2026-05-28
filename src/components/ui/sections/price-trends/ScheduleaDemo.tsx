"use client";

import React from "react";
import Image from "next/image";
import ContactForm from "./ContactForm";

const ScheduleaDemo = ({ maxWidthClass = "max-w-6xl" }) => {
  return (
    <section
      className={`${maxWidthClass} mx-auto 2xl:max-w-7xl px-4 stn-pad-x py-[25px] md:py-[50px] xl:pb-[90px]`}
    >
      <div className="flex flex-col md:flex-row gap-6 items-stretch">
        {/* LEFT SIDE */}
        {/*
          Min-height ladder for the image card:
          - Both children inside this `relative` parent are absolute (the
            Next/Image with `fill`, and the content overlay at `bottom-0`).
            That means the parent has NO in-flow children driving its height
            — without an explicit min-h the parent collapses, the image
            disappears (it sizes to parent), and the absolute content box
            overflows out the top and gets clipped by `overflow-hidden`.
          - Mobile (<sm, ~320–639px): the long descriptive paragraph wraps
            to ~9–11 lines at narrow widths. With h2 + padding it needs
            ~400–420px of vertical space; we add headroom for the image to
            show above it. min-h-[520px] keeps the overlay fully contained
            even at 320px viewport.
          - sm (640–767px): still flex-col on this breakpoint, so we still
            need an explicit min-h here (was previously `min-h-[auto]`,
            which collapsed the parent to 0 and only worked accidentally
            because the absolute content box rendered out of flow). Text
            wraps to ~4 lines at this width → ~420px is enough.
          - md+ (≥768px): layout switches to flex-row + items-stretch, so
            the sibling form column drives the height. `min-h-[auto]` is
            correct here and keeps the image card from being artificially
            taller than the form.
        */}
        <div className="relative w-full md:w-1/2  border-1 border-gray-4 rounded-xl overflow-hidden min-h-[520px] sm:min-h-[420px] md:min-h-[auto]">
          <Image
            src="/complexity-reduction/demo.webp"
            alt="Schedule Demo"
            fill
            className="object-cover rounded-xl"
            // `priority` removed 2026-05-04 — Schedule-A-Demo card is below
            // the fold on every route that renders it (price-trends, resource-
            // center/[slug], etc.). The preload it generated competed with the
            // real LCP resource for bandwidth.
            // priority
          />

          <div className="absolute bottom-0 w-full p-3 md:p-4">
            <div className="p-3 complexity-demo  rounded-md">
              <h2 className="stn-h2 text-purple-1 mb-4">Schedule A Demo</h2>
              <p className="text-[15px] md:text-[17px] 2xl:text-lg leading-relaxed text-justify">
                Experience how Procurement Resource transforms raw material
                price data into clear, decision ready intelligence. Optimise
                your performance with reliable, expert market data and analysis.
                Schedule your demo today to experience a live walk-through where
                our experts will showcase interactive price charts, forecasted
                prices, and insights driving the prices for your key
                commodities, tailored to your workflows. Contact us now!
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="w-full md:w-1/2 bg-gray-1 border-1 border-gray-4 rounded-xl p-4 md:p-5 flex flex-col justify-between">
          <div>
            <p className="text-md md:text-xl font-semibold text-black-1 mb-1">
              Our Team will be happy to assist you
            </p>
            <p className="text-sm text-black-1 opacity-[0.6] mb-6">
              We are just a text away
            </p>

            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScheduleaDemo;

{
  /* <form className="space-y-4">
  <div className="flex flex-col md:flex-row gap-4">
    <div className="w-full md:w-1/2">
      <label className="block mb-1 text-black-1 text-base font-normal">
        Name
      </label>
      <input
        type="text"
        placeholder="Full Name"
        className="w-full bg-white px-4 py-3 border-1 border-gray-4 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-2 placeholder:text-sm placeholder:text-gray-black-3"
      />
    </div>
    <div className="w-full md:w-1/2">
      <label className="block mb-1 text-black-1 text-base font-normal">
        Contact Number
      </label>
      <input
        type="tel"
        placeholder="Mobile"
        className="w-full bg-white px-4 py-3 border-1 border-gray-4 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-2 placeholder:text-sm placeholder:text-gray-black-3"
      />
    </div>
  </div>

  <div>
    <label className="block mb-1 text-black-1 text-base font-normal">
      E-Mail
    </label>
    <input
      type="email"
      placeholder="Business Email Id"
      className="w-full px-4 py-3 bg-white border-1 border-gray-4 rounded-md focus:outline-none focus:ring-1 focus:ring-gray-2 placeholder:text-sm placeholder:text-gray-black-3"
    />
  </div>

  <div>
    <label className="block mb-1 text-black-1 text-base font-normal">
      Message
    </label>
    <textarea
      placeholder="Mention Your Required Product And Region"
      className="w-full px-4 py-3 bg-white border-1 border-gray-4 rounded-md resize-none h-28 focus:outline-none focus:ring-1 focus:ring-gray-2 placeholder:text-sm placeholder:text-gray-black-3"
    ></textarea>
  </div>

  <button
    type="submit"
    className="w-full bg-purple-1 text-white py-3 rounded-md hover:bg-purple-2 transition-all text-center text-base font-normal"
  >
    Send Message
  </button>
</form> */
}
