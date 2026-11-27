"use client";

import React from "react";
import { Card, Chip, Separator } from "@heroui/react";
import { ArrowRight, Store } from "lucide-react";
import Link from "next/link";
import { IProduct } from "@/types/type";

function ChickpeaIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="ছোলা"
    >
      <path
        d="M16.5 6.5C11.2 6.5 7.5 10.6 7.5 15.8C7.5 21.4 11.4 25.5 16.5 25.5C21.2 25.5 24.5 22.1 24.5 17.6C24.5 14.3 22.4 11.8 19.6 11.2C18.5 11 17.7 10 17.7 8.9C17.7 7.5 17.2 6.5 16.5 6.5Z"
        fill="#E6A145"
        stroke="#A86418"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M12.5 14.5C13.8 13.6 15.6 13.8 16.8 14.8"
        stroke="#8C4E0E"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="15.5" cy="18.8" r="1.2" fill="#8C4E0E" />
    </svg>
  );
}

function DalIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="ডাল"
    >
      <ellipse
        cx="11.5"
        cy="17.5"
        rx="4.8"
        ry="3.6"
        transform="rotate(-25 11.5 17.5)"
        fill="#F97316"
        stroke="#C2410C"
        strokeWidth="1.5"
      />
      <ellipse
        cx="20.5"
        cy="18.5"
        rx="4.8"
        ry="3.6"
        transform="rotate(20 20.5 18.5)"
        fill="#FACC15"
        stroke="#A16207"
        strokeWidth="1.5"
      />
      <ellipse
        cx="16"
        cy="11.5"
        rx="4.5"
        ry="3.4"
        fill="#FB923C"
        stroke="#C2410C"
        strokeWidth="1.5"
      />
    </svg>
  );
}

function GingerIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="আদা"
    >
      <path
        d="M11.5 23.5C7.8 23.5 5 20.8 5 17.5C5 15.1 6.4 13.1 8.5 12.2C8.8 9.2 11.2 6.8 14.2 6.8C16.3 6.8 18.1 7.9 19.1 9.6C20 9.1 21 8.8 22.1 8.8C25.2 8.8 27.5 11.1 27.5 14C27.5 16.5 25.8 18.5 23.4 19C22.8 21.6 20.4 23.5 17.5 23.5H11.5Z"
        fill="#E5A95C"
        stroke="#B47228"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M10.5 17.8C12.2 17.8 13.6 16.6 14.1 14.9"
        stroke="#C68334"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M18.2 14.8C19.8 15.1 21.2 14.2 21.8 12.8"
        stroke="#C68334"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

const renderProductIcon = (product: IProduct) => {
  const slug = product.slug?.toLowerCase() || "";
  const nameBn = product.nameBn || "";
  const rawIcon = product.image || product.categoryIcon || "";

  if (slug.includes("chola") || nameBn.includes("ছোলা")) {
    return <ChickpeaIcon className="w-6 h-6" />;
  }

  if (
    product.category === "dal" ||
    slug.includes("dal") ||
    nameBn.includes("ডাল") ||
    rawIcon === "🫘"
  ) {
    return <DalIcon className="w-6 h-6" />;
  }

  if (slug.includes("ada") || nameBn.includes("আদা")) {
    return <GingerIcon className="w-6 h-6" />;
  }

  if (slug.includes("shim") || nameBn.includes("শিম")) {
    return <span className="text-2xl leading-none">🫛</span>;
  }

  return <span className="text-2xl leading-none">{rawIcon || "🛒"}</span>;
};

const formatUnitBn = (unit?: string) => {
  if (!unit) return "কেজি";
  const map: Record<string, string> = {
    kg: "কেজি",
    litre: "লিটার",
    liter: "লিটার",
    dozen: "ডজন",
    hal: "হালি",
    pcs: "পিস",
  };
  return map[unit.toLowerCase()] || unit;
};

export default function ProductCard({ product }: { product: IProduct }) {
  const isUp = product.change?.dir === "up";
  const isDown = product.change?.dir === "down";

  const pctAbs = Math.abs(product.change?.pct ?? 0);
  const formattedPct = pctAbs.toLocaleString("bn-BD", {
    minimumFractionDigits: pctAbs % 1 === 0 ? 0 : 1,
    maximumFractionDigits: 1,
  });

  const unitBn = formatUnitBn(product.unit);

  const marketMin =
    product.markets && product.markets.length > 0
      ? Math.min(...product.markets.map((m) => m.min))
      : undefined;

  const marketMax =
    product.markets && product.markets.length > 0
      ? Math.max(...product.markets.map((m) => m.max))
      : undefined;

  return (
    <Link href={`/product/${product.slug}`} className="block h-full group">
      <Card className="h-full p-5 rounded-3xl bg-[#fbfcfb] hover:bg-white border border-slate-200/80 shadow-[0_4px_20px_rgba(15,23,42,0.03)] hover:shadow-[0_10px_30px_rgba(15,23,42,0.08)] hover:border-[#0a8738]/40 transition-all flex flex-col justify-between">
        {/* Top Part: Icon, Category & Percentage Change */}
        <Card.Content className="p-0 flex flex-col gap-4">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-3">
              {/* Product Icon Box */}
              <div className="w-12 h-12 rounded-2xl bg-[#f1f4f2] border border-slate-200/60 flex items-center justify-center shrink-0">
                {renderProductIcon(product)}
              </div>

              {/* Category Badge & Unit */}
              <div className="flex flex-col items-start gap-1">
                {product.categoryNameBn && (
                  <Chip
                    size="sm"
                    className="px-2.5 py-0.5 h-5 rounded-full bg-[#e6f4ea] text-[#0a8738] font-bold text-[11px]"
                  >
                    {product.categoryNameBn}
                  </Chip>
                )}
                <span className="text-xs text-slate-500 font-medium">
                  প্রতি {unitBn}
                </span>
              </div>
            </div>

            {/* Percentage Change Badge */}
            <Chip
              size="sm"
              className={`px-2.5 py-0.5 h-6 rounded-full text-xs font-bold flex items-center gap-1 border ${
                isUp
                  ? "bg-[#fff1f2] text-[#dc2626] border-[#ffe4e6]"
                  : isDown
                    ? "bg-[#ecfdf5] text-[#0a8738] border-[#d1fae5]"
                    : "bg-slate-100 text-slate-600 border-slate-200"
              }`}
            >
              {isUp && "▲ "}
              {isDown && "▼ "}
              {!isUp && !isDown && "— "}
              {formattedPct}%
            </Chip>
          </div>

          {/* Product Name & Market Price Range */}
          <div className="flex flex-col gap-1.5 mt-0.5">
            <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-[#0a8738] transition-colors leading-snug">
              {product.nameBn}
            </h3>

            {marketMin !== undefined && marketMax !== undefined && (
              <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                <Store size={13} className="shrink-0 text-slate-400" />
                <span>
                  বাজার দর: {marketMin.toLocaleString("bn-BD")}৳ –{" "}
                  {marketMax.toLocaleString("bn-BD")}৳
                </span>
              </div>
            )}
          </div>
        </Card.Content>

        {/* Bottom Part: Today's Price & Action Circle */}
        <div className="mt-5">
          <Separator className="w-full bg-slate-100 mb-3.5" />

          <Card.Footer className="p-0 flex items-end justify-between">
            <div className="flex flex-col gap-0.5">
              <span className="text-[11px] text-slate-400 font-medium">
                আজকের দাম
              </span>
              <div className="flex items-baseline gap-1">
                <span className="text-xl font-extrabold text-slate-900">
                  {product.today.toLocaleString("bn-BD")} টাকা
                </span>
                <span className="text-xs text-slate-400 font-medium">
                  / {unitBn}
                </span>
              </div>
            </div>

            <div className="w-9 h-9 rounded-full bg-slate-100/80 group-hover:bg-[#0a8738] text-slate-500 group-hover:text-white flex items-center justify-center transition-colors shrink-0">
              <ArrowRight size={16} />
            </div>
          </Card.Footer>
        </div>
      </Card>
    </Link>
  );
}