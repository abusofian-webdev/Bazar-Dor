import React from "react";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { IProduct } from "@/types/type";

function ChickpeaIcon({ className = "w-9 h-9" }: { className?: string }) {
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

function DalIcon({ className = "w-9 h-9" }: { className?: string }) {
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

function GingerIcon({ className = "w-9 h-9" }: { className?: string }) {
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
    return <ChickpeaIcon className="w-9 h-9" />;
  }

  if (
    product.category === "dal" ||
    slug.includes("dal") ||
    nameBn.includes("ডাল") ||
    rawIcon === "🫘"
  ) {
    return <DalIcon className="w-9 h-9" />;
  }

  if (slug.includes("ada") || nameBn.includes("আদা")) {
    return <GingerIcon className="w-9 h-9" />;
  }

  if (slug.includes("shim") || nameBn.includes("শিম")) {
    return <span className="text-3xl sm:text-4xl leading-none">🫛</span>;
  }

  return (
    <span className="text-3xl sm:text-4xl leading-none">
      {rawIcon || "🛒"}
    </span>
  );
};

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

const formatBnNumber = (num: number, decimals = 0) => {
  const formatted = new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(num);
  return toBnDigits(formatted);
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

const isValidProduct = (item: unknown): item is IProduct => {
  if (!item || typeof item !== "object") return false;
  const p = item as Partial<IProduct>;
  return Boolean(p.slug || p.nameBn || typeof p.today === "number");
};

const ProductDetailsPage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;

  let product: IProduct | null = null;
  try {
    const apiUrl = (process.env.NEXT_PUBLIC_API_URL || "").replace(/\/$/, "");
    const res = await fetch(`${apiUrl}/products/${encodeURIComponent(slug)}`, {
      cache: "no-store",
    });

    if (res.ok) {
      const raw = await res.json();
      const candidate = raw?.product ?? raw?.data ?? raw;
      if (isValidProduct(candidate)) {
        product = candidate;
      }
    }

    // আলাদা /products/:slug না থাকলে বা ফাঁকা/ভিন্ন স্ট্রাকচার এলে /products থেকে slug দিয়ে খোঁজা
    if (!product) {
      const listRes = await fetch(`${apiUrl}/products`, {
        cache: "no-store",
      });
      if (listRes.ok) {
        const listRaw = await listRes.json();
        const items = Array.isArray(listRaw)
          ? listRaw
          : Array.isArray(listRaw?.products)
            ? listRaw.products
            : Array.isArray(listRaw?.data)
              ? listRaw.data
              : [];

        const matched = items.find(
          (item: unknown) =>
            isValidProduct(item) &&
            String(item.slug || "").toLowerCase() === slug.toLowerCase(),
        );

        if (matched && isValidProduct(matched)) {
          product = matched;
        }
      }
    }
  } catch (error) {
    console.error("Error fetching product details:", error);
  }

  if (!product) {
    return (
      <main className="min-h-screen w-full py-16 bg-[#f3f6f4]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-4">
          <div className="rounded-3xl bg-[#fbfcfb] border border-slate-200/80 p-10 space-y-4">
            <span className="text-5xl block">🛒</span>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
              পণ্যের দর পাওয়া যায়নি
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto">
              আপনি যে পণ্যের তথ্য খুঁজছেন সেটি পাওয়া যায়নি অথবা সরিয়ে নেওয়া
              হয়েছে।
            </p>
            <div className="pt-2">
              <Link
                href="/"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0a8738] hover:bg-[#086e2d] text-white font-bold rounded-xl text-xs sm:text-sm transition-colors"
              >
                <Home size={16} />
                <span>হোম পেজে ফিরে যান</span>
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  const unitBn = formatUnitBn(product.unit);
  const markets = Array.isArray(product.markets) ? product.markets : [];

  const marketRows = markets
    .map((m) => ({
      ...m,
      avg: (m.min + m.max) / 2,
    }))
    .sort((a, b) => a.avg - b.avg);

  const minMarketPrice =
    marketRows.length > 0
      ? Math.min(...marketRows.map((m) => m.min))
      : product.today;

  const maxMarketPrice =
    marketRows.length > 0
      ? Math.max(...marketRows.map((m) => m.max))
      : product.today;

  const avgMarketPrice =
    marketRows.length > 0
      ? marketRows.reduce((acc, m) => acc + m.avg, 0) / marketRows.length
      : product.today;

  const diffFromYesterday =
    typeof product.yesterday === "number" ? product.today - product.yesterday : 0;

  const isUp = product.change?.dir === "up";
  const isDown = product.change?.dir === "down";
  const pctAbs = Math.abs(product.change?.pct ?? 0);

  return (
    <main className="min-h-screen w-full py-6 sm:py-8 bg-[#f3f6f4]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-5">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center flex-wrap gap-1.5 text-xs text-slate-500 font-medium"
        >
          <Link href="/" className="hover:text-[#0a8738] transition-colors">
            হোম
          </Link>
          <ChevronRight size={13} className="text-slate-400" />
          <Link
            href={`/category/${product.category}`}
            className="hover:text-[#0a8738] transition-colors"
          >
            {product.categoryNameBn || product.category}
          </Link>
          <ChevronRight size={13} className="text-slate-400" />
          <span className="text-slate-700 font-semibold">{product.nameBn}</span>
        </nav>

        <section className="rounded-3xl bg-[#fbfcfb] border border-slate-200/80 p-5 sm:p-7 shadow-[0_1px_2px_rgba(0,0,0,0.02)] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-start sm:items-center gap-4 sm:gap-5">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#f1f4f2] border border-slate-200/60 flex items-center justify-center shrink-0">
              {renderProductIcon(product)}
            </div>

            <div className="space-y-1">
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                {product.nameBn}
              </h1>
              <p className="text-xs text-slate-500 font-medium">
                প্রতি {unitBn} · {product.categoryNameBn || product.category}
              </p>
              <p className="text-xs text-slate-500 pt-0.5">
                {diffFromYesterday > 0 ? (
                  <>
                    গতকালের তুলনায় আজ দর{" "}
                    <strong className="text-slate-800">
                      বেড়েছে + {toBnDigits(diffFromYesterday)} টাকা
                    </strong>
                  </>
                ) : diffFromYesterday < 0 ? (
                  <>
                    গতকালের তুলনায় আজ দর{" "}
                    <strong className="text-slate-800">
                      কমেছে - {toBnDigits(Math.abs(diffFromYesterday))} টাকা
                    </strong>
                  </>
                ) : (
                  <>
                    গতকালের তুলনায় আজ দর{" "}
                    <strong className="text-slate-800">অপরিবর্তিত আছে</strong>
                  </>
                )}
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-[#f4f7f5] border border-slate-200/70 px-6 py-4 flex flex-col items-center justify-center text-center shrink-0 min-w-36">
            <span className="text-[11px] font-medium text-slate-500">
              আজকের দর
            </span>
            <span className="text-2xl sm:text-3xl font-black text-slate-900 mt-0.5 leading-tight">
              {formatBnNumber(product.today)}
            </span>
            <span className="text-[11px] text-slate-500 font-medium mt-0.5">
              টাকা / {unitBn}
            </span>

            <span
              className={`mt-2 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                isUp
                  ? "bg-[#fff1f2] text-[#dc2626]"
                  : isDown
                    ? "bg-[#ecfdf5] text-[#0a8738]"
                    : "bg-slate-200/70 text-slate-600"
              }`}
            >
              {isUp && "▲"}
              {isDown && "▼"}
              {!isUp && !isDown && "—"}
              <span>
                {formatBnNumber(pctAbs, pctAbs % 1 === 0 ? 0 : 1)}%
              </span>
            </span>
          </div>
        </section>

        <section className="rounded-3xl bg-[#fbfcfb] border border-slate-200/80 p-5 sm:p-7 shadow-[0_1px_2px_rgba(0,0,0,0.02)] space-y-6">
          <div className="space-y-3.5">
            <h2 className="text-sm sm:text-base font-extrabold text-slate-900">
              দরের সারসংক্ষেপ
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <div className="rounded-2xl bg-[#f7faf8] border border-slate-200/70 p-4 space-y-1">
                <p className="text-[11px] font-medium text-slate-500">
                  সর্বনিম্ন দর
                </p>
                <p className="text-lg sm:text-xl font-extrabold text-[#0a8738]">
                  {formatBnNumber(minMarketPrice)} টাকা
                </p>
                <p className="text-[11px] text-slate-400">
                  সবচেয়ে কম দামের বাজার
                </p>
              </div>

              <div className="rounded-2xl bg-[#f7faf8] border border-slate-200/70 p-4 space-y-1">
                <p className="text-[11px] font-medium text-slate-500">
                  সর্বোচ্চ দর
                </p>
                <p className="text-lg sm:text-xl font-extrabold text-[#dc2626]">
                  {formatBnNumber(maxMarketPrice)} টাকা
                </p>
                <p className="text-[11px] text-slate-400">
                  সবচেয়ে বেশি দামের বাজার
                </p>
              </div>

              <div className="rounded-2xl bg-[#f7faf8] border border-slate-200/70 p-4 space-y-1">
                <p className="text-[11px] font-medium text-slate-500">
                  গড় দর
                </p>
                <p className="text-lg sm:text-xl font-extrabold text-[#0a8738]">
                  {formatBnNumber(avgMarketPrice, avgMarketPrice % 1 === 0 ? 0 : 1)}{" "}
                  টাকা
                </p>
                <p className="text-[11px] text-slate-400">
                  প্রতি {unitBn}-এর হিসাবে
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-3.5">
            <h2 className="text-sm sm:text-base font-extrabold text-slate-900">
              বাজারভিত্তিক আজকের দাম
            </h2>

            {marketRows.length === 0 ? (
              <div className="rounded-2xl border border-slate-200/70 p-6 text-center text-xs sm:text-sm text-slate-500">
                এই পণ্যের বাজারভিত্তিক দর পাওয়া যায়নি।
              </div>
            ) : (
              <div className="overflow-x-auto rounded-2xl border border-slate-200/70 bg-white">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200/70 text-[11px] sm:text-xs font-semibold text-slate-500 bg-[#fafbfa]">
                      <th className="py-3 px-4">বাজার</th>
                      <th className="py-3 px-4">বিভাগ</th>
                      <th className="py-3 px-4 text-right">সর্বনিম্ন</th>
                      <th className="py-3 px-4 text-right">সর্বোচ্চ</th>
                      <th className="py-3 px-4 text-right">গড়</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs sm:text-[13px]">
                    {marketRows.map((m, idx) => (
                      <tr
                        key={`${m.market}-${m.division}-${idx}`}
                        className="hover:bg-[#f7faf8] transition-colors"
                      >
                        <td className="py-3 px-4 font-bold text-slate-800 whitespace-nowrap">
                          {m.market}
                        </td>
                        <td className="py-3 px-4 text-slate-500 whitespace-nowrap">
                          {m.division}
                        </td>
                        <td className="py-3 px-4 text-right text-slate-600 whitespace-nowrap">
                          {formatBnNumber(m.min)} টাকা
                        </td>
                        <td className="py-3 px-4 text-right text-slate-600 whitespace-nowrap">
                          {formatBnNumber(m.max)} টাকা
                        </td>
                        <td className="py-3 px-4 text-right font-extrabold text-slate-900 whitespace-nowrap">
                          {formatBnNumber(m.avg, m.avg % 1 === 0 ? 0 : 1)} টাকা
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
};

export default ProductDetailsPage;