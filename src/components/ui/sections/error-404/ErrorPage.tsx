"use client";

import React from "react";
import Btn from "../../common/Btn";

const Error404 = () => {
  return (
    // data-testid: shares the "app-error-boundary" crash marker with the two
    // error boundaries ((site)/error.tsx + global-error.tsx) so a single
    // selector can catch ANY non-happy state. IMPORTANT: a 404 is an EXPECTED
    // state, not a crash — data-error-boundary="not-found" lets automation
    // exclude legitimate 404s from true crash assertions, e.g.
    //   [data-testid="app-error-boundary"]:not([data-error-boundary="not-found"])
    // This component is rendered by BOTH not-found routes
    // (src/app/not-found.tsx + src/app/(site)/not-found.tsx), so this one
    // attribute covers both.
    <section
      data-testid="app-error-boundary"
      data-error-boundary="not-found"
      className="stn-pad-x bg-gray-1 min-h-screen flex items-center justify-center py-10"
    >
      <div className="max-w-2xl mx-auto text-center">
        {/* Content Card */}
        <div className="bg-white border border-gray-4 p-8 shadow-xl rounded-2xl">
          {/* SVG Illustration - Inside the card */}
          <div className="">
            <svg
              className="w-full max-w-sm mx-auto"
              viewBox="0 0 500 280"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Background Elements */}
              <circle cx="250" cy="140" r="100" fill="#F3E8FF" opacity="0.5" />
              <circle cx="380" cy="70" r="25" fill="#E9D5FF" opacity="0.6" />
              <circle cx="100" cy="180" r="20" fill="#E9D5FF" opacity="0.6" />

              {/* Main 404 Text */}
              <text
                x="250"
                y="155"
                textAnchor="middle"
                fill="#8B5CF6"
                style={{
                  fontSize: "90px",
                  fontWeight: "bold",
                  fontFamily: "system-ui",
                }}
              >
                404
              </text>

              {/* Magnifying Glass */}
              <g transform="translate(340, 90)">
                <circle
                  cx="25"
                  cy="25"
                  r="22"
                  stroke="#8B5CF6"
                  strokeWidth="4"
                  fill="none"
                />
                <line
                  x1="42"
                  y1="42"
                  x2="58"
                  y2="58"
                  stroke="#8B5CF6"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <text
                  x="25"
                  y="30"
                  textAnchor="middle"
                  fill="#8B5CF6"
                  style={{ fontSize: "18px", fontWeight: "bold" }}
                >
                  ?
                </text>
              </g>

              {/* Broken Chain / Link Icon */}
              <g transform="translate(80, 80)">
                <path
                  d="M15 25 L25 15 Q35 5 45 15 L55 25"
                  stroke="#A78BFA"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                />
                <path
                  d="M22 40 L32 30"
                  stroke="#A78BFA"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray="4 4"
                />
                <path
                  d="M40 50 L50 40 Q60 30 70 40 L80 50"
                  stroke="#A78BFA"
                  strokeWidth="3"
                  fill="none"
                  strokeLinecap="round"
                />
              </g>

              {/* Decorative Stars */}
              <g fill="#8B5CF6">
                <polygon points="420,170 423,178 432,178 425,183 428,192 420,187 412,192 415,183 408,178 417,178" />
                <polygon
                  points="70,120 72,125 78,125 73,129 75,135 70,131 65,135 67,129 62,125 68,125"
                  opacity="0.7"
                />
                <polygon
                  points="180,50 182,55 188,55 183,59 185,65 180,61 175,65 177,59 172,55 178,55"
                  opacity="0.5"
                />
              </g>

              {/* Floating Document with X */}
              <g transform="translate(380, 160)">
                <rect
                  x="0"
                  y="0"
                  width="35"
                  height="45"
                  rx="4"
                  fill="white"
                  stroke="#D8B4FE"
                  strokeWidth="2"
                />
                <line
                  x1="6"
                  y1="10"
                  x2="28"
                  y2="10"
                  stroke="#E9D5FF"
                  strokeWidth="2"
                />
                <line
                  x1="6"
                  y1="17"
                  x2="24"
                  y2="17"
                  stroke="#E9D5FF"
                  strokeWidth="2"
                />
                <line
                  x1="6"
                  y1="24"
                  x2="20"
                  y2="24"
                  stroke="#E9D5FF"
                  strokeWidth="2"
                />
                <circle cx="17" cy="35" r="7" fill="#FEE2E2" />
                <path
                  d="M13 31 L21 39 M21 31 L13 39"
                  stroke="#EF4444"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </g>

              {/* Cloud */}
              <g transform="translate(50, 35)" fill="#F3E8FF">
                <ellipse cx="22" cy="18" rx="18" ry="13" />
                <ellipse cx="40" cy="20" rx="13" ry="10" />
                <ellipse cx="32" cy="25" rx="16" ry="8" />
              </g>
            </svg>
          </div>

          {/* Oops Heading - Using solid purple color */}
          <h1 className="text-5xl md:text-6xl font-bold text-purple-1 mb-3">
            Oops!
          </h1>

          <h2 className="text-xl md:text-2xl font-semibold text-black-1 mb-3">
            Page Not Found
          </h2>

          <p className="text-base md:text-lg text-black-2 mb-8 max-w-md mx-auto">
            The page you&apos;re looking for seems to have wandered off. It
            might have been moved, deleted, or never existed.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
            <Btn
              href="/"
              pressScale={0.97}
              className="bg-purple-1 hover:bg-purple-2 text-white text-base lg:text-lg px-8 py-3 rounded-xl font-medium transition-all inline-flex items-center justify-center gap-2 min-w-[160px] shadow-lg shadow-purple-1/25"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                />
              </svg>
              Go Home
            </Btn>

            <Btn
              onClick={() => window.history.back()}
              pressScale={0.97}
              className="bg-white hover:bg-gray-50 text-purple-1 border-2 border-purple-1 text-base lg:text-lg px-8 py-3 rounded-xl font-medium transition-all inline-flex items-center justify-center gap-2 min-w-[160px]"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
              Go Back
            </Btn>
          </div>
        </div>

        {/* Help Text */}
        <p className="mt-6 text-sm text-black-1">
          Need help?{" "}
          <Btn
            href="/contact-us"
            pressScale={0.98}
            className="text-purple-1 hover:text-purple-2 underline font-medium"
          >
            Contact our support team
          </Btn>
        </p>
      </div>
    </section>
  );
};

export default Error404;
