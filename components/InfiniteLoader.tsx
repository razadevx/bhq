"use client";

import { useState, useEffect } from "react";

const FUNNY_MESSAGES = [
  "Loading website... still waiting for the invoice to clear.",
  "Checking bank account... nope, still empty.",
  "Loading at 99%... will hit 100% after payment.",
  "Summoning pixels... they're on strike until paid.",
  "Buffering... turns out developers run on coffee and money.",
  "Almost loaded... just kidding, payment pending.",
  "Searching for the missing payment... 404 Not Found.",
  "Please wait... or pay the developer to unlock the site.",
];

export default function InfiniteLoader() {
  const [msgIndex, setMsgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % FUNNY_MESSAGES.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#000000] text-white px-6 text-center select-none"
      role="status"
      aria-label="Loading"
    >
      {/* Spinner */}
      <div className="w-12 h-12 rounded-full border-2 border-white/15 border-t-[#fb8e00] animate-spin mb-6" />

      {/* Rotating Funny Message */}
      <p className="text-sm sm:text-base font-medium text-gray-300 max-w-md min-h-[3rem] flex items-center justify-center transition-opacity duration-300">
        {FUNNY_MESSAGES[msgIndex]}
      </p>

      {/* Stuck 99% Progress Bar */}
      <div className="w-56 sm:w-64 mt-4">
        <div className="flex justify-between text-[11px] font-mono text-gray-500 mb-1.5">
          <span>STATUS: PENDING</span>
          <span className="text-[#fb8e00]">99%</span>
        </div>
        <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
          <div className="h-full w-[99%] rounded-full bg-gradient-to-r from-[#fb8e00] to-[#ffb03a] animate-pulse" />
        </div>
      </div>
    </div>
  );
}
