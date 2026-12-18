"use client";

export default function InfiniteLoader() {
  return (
    <div
      className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#000000] text-white px-6 text-center select-none"
      role="status"
      aria-label="Loading"
    >
      {/* Spinner */}
      <div className="w-12 h-12 rounded-full border-2 border-white/15 border-t-[#fb8e00] animate-spin mb-6" />

      {/* Stuck 99% Progress Bar */}
      <div className="w-56 sm:w-64">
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
