"use client";

import { useState } from "react";

export default function CookieBar() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="fixed z-50 left-0 right-0 bottom-0 bg-white border-t border-gray-4 shadow-[0_10px_15px_-3px_rgba(0,0,0,0.1)] flex flex-wrap items-center justify-between gap-5 px-6 md:px-8 py-4">
      <p className="text-sm">We use cookies to improve your experience and analyze website traffic.</p>
      <div className="flex gap-3">
        <button
          onClick={() => setVisible(false)}
          className="font-semibold text-sm bg-purple-1 text-white rounded-lg px-5 py-2 hover:opacity-90 transition-opacity"
        >
          Accept
        </button>
        <button
          onClick={() => setVisible(false)}
          className="font-semibold text-sm border border-gray-4 rounded-lg px-5 py-2 hover:bg-gray-1 transition-colors"
        >
          Reject All
        </button>
      </div>
    </div>
  );
}
