"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Chip } from "@heroui/react";
import { LayoutGrid, Search, X } from "lucide-react";
import ProductCard from "./ProductCard";
import { IProduct } from "@/types/type";

export default function AllProductsSection() {
  const [products, setProducts] = useState<IProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  useEffect(() => {
    const fetchAllProducts = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products`);
        if (!res.ok) throw new Error("Failed to fetch products");
        const data: IProduct[] = await res.json();

        setProducts(data);
      } catch (error) {
        console.error("Error loading all products data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAllProducts();
  }, []);

  // প্রোডাক্ট ডেটা থেকেই ইউনিক ক্যাটাগরি তালিকা তৈরি
  const categories = useMemo(() => {
    const map = new Map<
      string,
      { slug: string; nameBn: string; icon?: string }
    >();
    products.forEach((p) => {
      if (p.category && !map.has(p.category)) {
        map.set(p.category, {
          slug: p.category,
          nameBn: p.categoryNameBn || p.category,
          icon: p.category === "dal" ? "🌿" : p.categoryIcon,
        });
      }
    });
    return Array.from(map.values());
  }, [products]);

  // সার্চ এবং ক্যাটাগরি অনুযায়ী ফিল্টার
  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "all" || product.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!q) return true;

      const nameMatch = product.nameBn?.toLowerCase().includes(q);
      const catMatch = product.categoryNameBn?.toLowerCase().includes(q);
      const slugMatch = product.slug?.toLowerCase().includes(q);
      const marketMatch = product.markets?.some(
        (m) =>
          m.market?.toLowerCase().includes(q) ||
          m.division?.toLowerCase().includes(q),
      );

      return Boolean(nameMatch || catMatch || slugMatch || marketMatch);
    });
  }, [products, searchQuery, selectedCategory]);

  return (
    <section id="all-products" className="w-full py-12 bg-[#f3f6f4]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
          <div className="flex flex-col items-start gap-2">
            <Chip
              size="sm"
              className="px-3 py-1 h-auto rounded-full bg-[#e6f4ea] text-[#0a8738] font-bold text-xs flex items-center gap-1.5"
            >
              <LayoutGrid size={14} className="shrink-0" />
              <span>সকল তালিকা</span>
            </Chip>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              সব পণ্য
            </h2>

            <p className="text-xs sm:text-sm text-slate-500 font-medium">
              চাল, ডাল, তেল, সবজি ও মাছসহ সব নিত্যপ্রয়োজনীয় পণ্যের সম্পূর্ণ
              বাজার দর
            </p>
          </div>

          <span className="text-xs text-slate-400 font-medium">
            মোট {filteredProducts.length.toLocaleString("bn-BD")}টি পণ্য পাওয়া
            গেছে
          </span>
        </div>

        {/* Search & Category Filter Bar */}
        <div className="mb-7 flex flex-col gap-3.5">
          <div className="relative max-w-md w-full">
            <Search
              size={16}
              className="text-slate-400 shrink-0 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            />

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="পণ্যের নাম, বিভাগ বা বাজার খুঁজুন..."
              className="w-full h-10 pl-9 pr-9 rounded-xl bg-[#fbfcfb] border border-slate-200/90 hover:border-[#0a8738]/50 focus:outline-none focus:border-[#0a8738] text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 shadow-[0_1px_2px_rgba(0,0,0,0.02)] transition-colors"
            />

            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="সার্চ মুছুন"
                className="text-slate-400 hover:text-slate-600 absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
              >
                <X size={15} />
              </button>
            )}
          </div>

          {!loading && categories.length > 0 && (
            <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
              <button
                type="button"
                onClick={() => setSelectedCategory("all")}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  selectedCategory === "all"
                    ? "bg-[#0a8738] text-white shadow-2xs"
                    : "bg-[#fbfcfb] text-slate-600 border border-slate-200/80 hover:bg-white"
                }`}
              >
                সব ক্যাটাগরি
              </button>

              {categories.map((cat) => {
                const isActive = selectedCategory === cat.slug;
                const displayIcon = cat.slug === "dal" ? "🌿" : cat.icon;

                return (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => setSelectedCategory(cat.slug)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                      isActive
                        ? "bg-[#0a8738] text-white shadow-2xs"
                        : "bg-[#fbfcfb] text-slate-600 border border-slate-200/80 hover:bg-white"
                    }`}
                  >
                    {displayIcon && <span>{displayIcon}</span>}
                    <span>{cat.nameBn}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Cards Grid (3 Columns on Desktop) */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[...Array(9)].map((_, idx) => (
              <div
                key={idx}
                className="h-52 rounded-3xl bg-slate-200/60 animate-pulse"
              />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="rounded-3xl bg-[#fbfcfb] border border-slate-200/80 p-10 text-center flex flex-col items-center gap-3">
            <p className="text-sm font-semibold text-slate-600">
              আপনার খোঁজা শর্ত অনুযায়ী কোনো পণ্য পাওয়া যায়নি।
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("all");
              }}
              className="px-4 py-2 rounded-xl bg-[#0a8738] hover:bg-[#086e2d] text-white text-xs font-bold transition-colors cursor-pointer"
            >
              সব পণ্য দেখুন
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}