"use client";

import React from "react";
import { ProgressCircle } from "@heroui/react";

const Loading = () => {
  return (
    <main className="min-h-[70vh] w-full bg-[#f3f6f4] flex flex-col items-center justify-center px-4 py-16">
      <div className="flex flex-col items-center gap-3 rounded-3xl bg-[#fbfcfb] border border-slate-200/80 px-8 py-7 shadow-[0_4px_20px_rgba(15,23,42,0.03)]">
        <ProgressCircle
          isIndeterminate
          aria-label="লোড হচ্ছে"
          className="text-[#0a8738]"
        >
          <ProgressCircle.Track>
            <ProgressCircle.TrackCircle />
            <ProgressCircle.FillCircle />
          </ProgressCircle.Track>
        </ProgressCircle>

        <p className="text-xs sm:text-sm font-bold text-slate-700">
          তথ্য লোড হচ্ছে...
        </p>
        <p className="text-[11px] text-slate-400 font-medium">
          বাজার দর আপডেট আনা হচ্ছে
        </p>
      </div>
    </main>
  );
};

export default Loading;