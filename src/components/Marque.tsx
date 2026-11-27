"use client";

import React from "react";
import Marquee from "react-fast-marquee";
import Link from "next/link";

const LIVE_PRICES = [
  {
    id: 1,
    slug: "swarnamachi-chal",
    nameBn: "স্বর্ণমাছি চাল",
    unit: "কেজি",
    image: "🍚",
    today: "১৪৮",
    change: { dir: "up", pct: "২.১%" },
  },
  {
    id: 2,
    slug: "miniket-chal",
    nameBn: "মিনিকেট চাল",
    unit: "কেজি",
    image: "🍚",
    today: "৯৯",
    change: { dir: "down", pct: "২.৯%" },
  },
  {
    id: 3,
    slug: "batam-size-chal",
    nameBn: "বাটাম সাইজ চাল",
    unit: "কেজি",
    image: "🍚",
    today: "৬৬",
    change: { dir: "up", pct: "৩.৫%" },
  },
  {
    id: 4,
    slug: "mosur-dal",
    nameBn: "মসুর ডাল",
    unit: "কেজি",
    image: "🥬",
    today: "১৪২",
    change: { dir: "up", pct: "২.৯%" },
  },
  {
    id: 5,
    slug: "chola",
    nameBn: "ছোলা",
    unit: "কেজি",
    image: "🥬",
    today: "১২০",
    change: { dir: "down", pct: "২.৪%" },
  },
  {
    id: 6,
    slug: "amon-dal",
    nameBn: "আমন ডাল",
    unit: "কেজি",
    image: "🥬",
    today: "১৩৫",
    change: { dir: "up", pct: "১.৮%" },
  },
];

export default function Marque() {
  return (
    <div className="w-full bg-[#f8faf9] border-b border-slate-200/80 flex items-center h-11 overflow-hidden">
      <Marquee
        pauseOnHover={true}
        speed={45}
        gradient={false}
        className="flex items-center h-full overflow-hidden"
      >
        {LIVE_PRICES.map((item) => {
          const isUp = item.change.dir === "up";
          const isDown = item.change.dir === "down";

          return (
            <Link
              key={item.id}
              href={`/product/${item.slug}`}
              className="inline-flex items-center gap-2 px-5 h-11 border-r border-slate-200/90 hover:bg-white/80 transition-colors whitespace-nowrap text-xs sm:text-sm"
            >
              {/* Product Icon */}
              <span className="text-base leading-none">{item.image}</span>

              {/* Product Name */}
              <span className="font-bold text-slate-800">{item.nameBn}</span>

              {/* Today's Price & Unit */}
              <span className="font-medium text-slate-700">
                {item.today} টাকা/{item.unit}
              </span>

              {/* Percentage Box */}
              <span
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full border text-[11px] font-bold leading-tight ${
                  isUp
                    ? "bg-red-50 text-[#dc2626] border-red-200/80"
                    : isDown
                      ? "bg-emerald-50 text-[#0a8738] border-emerald-200/80"
                      : "bg-slate-100 text-slate-600 border-slate-200/80"
                }`}
              >
                {isUp && <span className="text-[9px]">▲</span>}
                {isDown && <span className="text-[9px]">▼</span>}
                {!isUp && !isDown && <span>—</span>}
                <span>{item.change.pct}</span>
              </span>
            </Link>
          );
        })}
      </Marquee>
    </div>
  );
}