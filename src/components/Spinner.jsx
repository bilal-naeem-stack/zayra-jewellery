"use client";

export default function Spinner({ fullScreen = false, text = "Loading..." }) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 ${
        fullScreen ? "min-h-[60vh] bg-[#F5F2EB] text-[#0A2424]" : "py-8"
      }`}
    >
      <div className="w-8 h-8 border-2 border-[#0A2424]/20 border-t-[#0A2424] rounded-full animate-spin" />
      <p className="text-[11px] uppercase tracking-[0.25em] text-[#0A2424]/70">
        {text}
      </p>
    </div>
  );
}