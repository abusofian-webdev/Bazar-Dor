import React from "react";

export default function Loading() {
  return (
    <main className="min-h-screen w-full py-8 sm:py-10 bg-[#f3f6f4]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-5 animate-pulse">
        {/* ব্যাক লিংক স্কেলেটন */}
        <div className="h-4 w-32 bg-slate-200/80 rounded-md" />

        {/* টপ ক্যাটাগরি ব্যানার কার্ড স্কেলেটন */}
        <div className="bg-[#fbfcfb] rounded-3xl border border-slate-200/80 p-5 sm:p-7 shadow-[0_1px_2px_rgba(0,0,0,0.02)] flex items-center gap-4 sm:gap-6">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#e6f4ea]/80 shrink-0" />
          <div className="flex flex-col gap-2.5 w-full">
            <div className="flex flex-wrap items-center gap-3">
              <div className="h-7 sm:h-8 w-28 sm:w-36 bg-slate-200/80 rounded-lg" />
              <div className="h-6 w-24 bg-[#e6f4ea] rounded-full" />
            </div>
            <div className="h-4 w-56 sm:w-80 bg-slate-200/70 rounded-md" />
          </div>
        </div>

        {/* প্রোডাক্ট কার্ডস গ্রিড স্কেলেটন */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 pt-1">
          {[...Array(6)].map((_, idx) => (
            <div
              key={idx}
              className="bg-[#fbfcfb] rounded-3xl border border-slate-200/80 p-5 space-y-4 shadow-[0_4px_20px_rgba(15,23,42,0.03)]"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#f1f4f2] shrink-0" />
                  <div className="space-y-2">
                    <div className="h-4 w-14 bg-[#e6f4ea] rounded-full" />
                    <div className="h-3.5 w-20 bg-slate-200/70 rounded-md" />
                  </div>
                </div>
                <div className="h-6 w-16 bg-[#ecfdf5] rounded-full" />
              </div>

              <div className="space-y-2 pt-1">
                <div className="h-5 w-3/4 bg-slate-200/80 rounded-md" />
                <div className="h-3.5 w-1/2 bg-slate-200/70 rounded-md" />
              </div>

              <div className="pt-3.5 border-t border-slate-100 flex items-end justify-between">
                <div className="space-y-2">
                  <div className="h-3 w-20 bg-slate-200/70 rounded-md" />
                  <div className="h-6 w-28 bg-slate-200/80 rounded-md" />
                </div>
                <div className="w-9 h-9 rounded-full bg-slate-200/80 shrink-0" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}