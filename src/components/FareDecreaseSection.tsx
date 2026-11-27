"use client";

import React, { useEffect, useState } from "react";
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

const toBnDigits = (val: string | number) => {
  const bnMap: Record<string, string> = {
    "0": "০",
    "1": "১",
    "2": "২",
    "3": "৩",
    "4": "৪",
    "5": "৫",
    "6": "৬",
    "7": "৭",
    "8": "৮",
    "9": "৯",
  };
  return String(val).replace(/[0-9]/g, (d) => bnMap[d]);
};

const formatBnPrice = (amount: number) => {
  const formatted = new Intl.NumberFormat("en-IN").format(amount);
  return toBnDigits(formatted);
};

const formatPerUnitBn = (unit?: string) => {
  if (!unit) return "প্রতি কেজি";
  const u = unit.toLowerCase();
  if (u === "kg" || u === "কেজি") return "প্রতি কেজি";
  if (u === "dozen" || u === "ডজন" || u === "হালি") return "প্রতি ডজন";
  if (u === "pcs" || u === "পিস") return "প্রতি পিস";
  if (u === "liter" || u === "লিটার") return "প্রতি লিটার";
  return `প্রতি ${unit}`;
};

const renderProductIcon = (product: IProduct) => {
  const slug = product.slug?.toLowerCase() || "";
  const nameBn = product.nameBn || "";

  if (slug.includes("chola") || nameBn.includes("ছোলা")) {
    return <ChickpeaIcon className="w-6 h-6" />;
  }

  if (slug.includes("ada") || nameBn.includes("আদা")) {
    return <GingerIcon className="w-6 h-6" />;
  }

  if (slug.includes("shim") || nameBn.includes("শিম")) {
    return <span className="text-xl leading-none">🫛</span>;
  }

  return (
    <span className="text-xl leading-none">
      {product.image || product.categoryIcon || "🛒"}
    </span>
  );
};

export default function PriceDecreaseSection() {
  const [topDecreasedProducts, setTopDecreasedProducts] = useState<IProduct[]>(
    [],
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products`);
        if (!res.ok) throw new Error("Failed to fetch products");
        const data: IProduct[] = await res.json();

        const filteredAndSorted = data
          .filter((item) => item.change?.dir === "down")
          .sort((a, b) => (b.change?.pct ?? 0) - (a.change?.pct ?? 0))
          .slice(0, 6);

        setTopDecreasedProducts(filteredAndSorted);
      } catch (error) {
        console.error("Error loading price decrease data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <section className="w-full py-8 sm:py-10 bg-[#f3f6f4]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Section Heading */}
        <div className="flex items-center gap-2 mb-5">
          <span className="text-[#0a8738] text-sm sm:text-base leading-none">
            ▼
          </span>
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
            আজ দাম কমেছে
          </h2>
        </div>

        {/* Cards Grid (3 Columns on Desktop) */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {[...Array(6)].map((_, idx) => (
              <div
                key={idx}
                className="h-32 rounded-2xl bg-slate-200/70 animate-pulse"
              />
            ))}
          </div>
        ) : topDecreasedProducts.length === 0 ? (
          <div className="rounded-2xl bg-[#fbfcfb] border border-slate-200/80 p-6 text-center text-sm text-slate-500">
            আজ কোনো পণ্যের দাম কমেনি।
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {topDecreasedProducts.map((product) => (
              <Link
                key={product.id}
                href={`/product/${product.slug}`}
                className="group flex flex-col justify-between rounded-2xl bg-[#fbfcfb] hover:bg-white border border-slate-200/80 hover:border-slate-300/90 p-4 sm:p-5 transition-all shadow-[0_1px_2px_rgba(0,0,0,0.02)]"
              >
                {/* Top Row: Icon Box + Name & Unit */}
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-[#f1f4f2] flex items-center justify-center shrink-0">
                    {renderProductIcon(product)}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-[15px] font-bold text-slate-900 truncate group-hover:text-[#0a8738] transition-colors">
                      {product.nameBn}
                    </h3>
                    <p className="text-[11px] sm:text-xs text-slate-400 font-medium mt-0.5">
                      {formatPerUnitBn(product.unit)}
                    </p>
                  </div>
                </div>

                {/* Bottom Row: Today's Price + Decrease Percentage Pill */}
                <div className="mt-4 flex items-end justify-between gap-2">
                  <div>
                    <span className="block text-[11px] text-slate-400 font-medium">
                      আজকের দাম
                    </span>
                    <span className="text-base sm:text-lg font-extrabold text-slate-900">
                      {formatBnPrice(product.today)} টাকা
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#ecfdf5] border border-emerald-100 text-[#0a8738] text-[11px] font-bold leading-none">
                    <span className="text-[9px]">▼</span>
                    <span>{toBnDigits(Math.abs(product.change?.pct ?? 0))}%</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}