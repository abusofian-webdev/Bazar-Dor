"use client";

import React from "react";
import { Button, Chip } from "@heroui/react";
import Link from "next/link";

export default function HeroSection() {
  const formattedDate = new Date().toLocaleDateString("bn-BD", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <section className="w-full py-6 sm:py-8 px-4 sm:px-6 bg-[#f3f6f4]">
      <div className="max-w-5xl mx-auto rounded-3xl bg-[#fbfcfb] border border-slate-200/80 px-6 py-7 sm:px-10 sm:py-9 shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Left Column: Date Badge, Heading, Description & CTA */}
          <div className="flex flex-col items-start text-left max-w-xl">
            {/* Top Date Badge */}
            <Chip
              size="sm"
              className="px-3.5 py-1 h-auto rounded-full bg-[#e6f4ea] text-[#0a8738] text-xs font-semibold mb-4"
            >
              {formattedDate}
            </Chip>

            {/* Main Heading */}
            <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight text-slate-900">
              আজকের বাজারের দাম এক নজরে
            </h1>

            {/* Subtitle / Description */}
            <p className="mt-3 text-xs sm:text-sm text-slate-500 leading-relaxed font-medium">
              চাল, ডাল, তেল, সবজি, মাছ, মাংস, ডিম ও মসলার দাম — বাজারভিত্তিক
              বিস্তারিত, গড়, সর্বনিম্ন-সর্বাধিক এবং দামের পরিবর্তন এক জায়গায়।
            </p>

            {/* Action Button */}
            <div className="mt-6">
              <Link href="/#all-products">
                <Button
                  type="button"
                  className="h-10 px-5 rounded-xl bg-[#0a8738] hover:bg-[#086e2d] text-white font-bold text-xs sm:text-sm shadow-sm transition-colors cursor-pointer"
                >
                  সব পণ্য দেখুন
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Column: Fruit Basket Illustration */}
          <div className="shrink-0 flex items-center justify-center">
            <svg
              width="190"
              height="165"
              viewBox="0 0 220 190"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="ফলের ঝুড়ি"
              className="w-40 sm:w-48 h-auto"
            >
              {/* নিচের ছায়া */}
              <ellipse cx="110" cy="172" rx="76" ry="9" fill="#E5E7EB" />

              {/* সবুজ আপেল (ডানে পেছনে) */}
              <path
                d="M128 52C127 42 121 35 113 33"
                stroke="#15803D"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <path
                d="M128 50C132 41 139 36 146 37C143 44 136 49 128 50Z"
                fill="#16A34A"
              />
              <circle cx="131" cy="79" r="28" fill="#16A34A" />
              <ellipse
                cx="121"
                cy="70"
                rx="4.5"
                ry="8"
                transform="rotate(-20 121 70)"
                fill="#4ADE80"
                fillOpacity="0.65"
              />

              {/* লাল আপেল (বামে পেছনে) */}
              <path
                d="M84 58C83 48 87 40 93 36"
                stroke="#15803D"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <path
                d="M85 55C78 49 71 49 66 53C71 58 78 59 85 55Z"
                fill="#16A34A"
              />
              <circle cx="85" cy="84" r="26" fill="#EF4444" />
              <ellipse
                cx="75"
                cy="76"
                rx="4"
                ry="7.5"
                transform="rotate(-20 75 76)"
                fill="#FCA5A5"
                fillOpacity="0.65"
              />

              {/* বেগুনি ফল (বামে সামনে) */}
              <path
                d="M62 84C62 77 65 72 69 70"
                stroke="#15803D"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <circle cx="62" cy="99" r="16" fill="#8B5CF6" />

              {/* কমলা (মাঝখানে সামনে) */}
              <path
                d="M107 79C107 73 110 68 114 66"
                stroke="#15803D"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <circle cx="107" cy="95" r="17" fill="#F97316" />

              {/* হলুদ ফল (ডানে সামনে) */}
              <path
                d="M150 81C151 74 155 69 160 68"
                stroke="#15803D"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <circle cx="150" cy="98" r="18" fill="#F59E0B" />

              {/* ঝুড়ির মূল অংশ */}
              <path
                d="M44 108H176L164 166C163.2 169.5 160.1 172 156.5 172H63.5C59.9 172 56.8 169.5 56 166L44 108Z"
                fill="#9A4416"
              />

              {/* ঝুড়ির উপরের বর্ডার/রিম */}
              <rect
                x="39"
                y="102"
                width="142"
                height="13"
                rx="4"
                fill="#7C2D12"
              />

              {/* ঝুড়ির খাড়া দাগগুলো */}
              <line
                x1="72"
                y1="115"
                x2="77"
                y2="172"
                stroke="#7C2D12"
                strokeWidth="3"
              />
              <line
                x1="97"
                y1="115"
                x2="99"
                y2="172"
                stroke="#7C2D12"
                strokeWidth="3"
              />
              <line
                x1="123"
                y1="115"
                x2="121"
                y2="172"
                stroke="#7C2D12"
                strokeWidth="3"
              />
              <line
                x1="148"
                y1="115"
                x2="143"
                y2="172"
                stroke="#7C2D12"
                strokeWidth="3"
              />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}