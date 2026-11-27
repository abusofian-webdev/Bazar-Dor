import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import CategoryProducts from "@/components/CategoryProducts";
import { ICategory, IProduct } from "@/types/type";

const CATEGORY_FALLBACK: Record<
  string,
  { nameBn: string; icon: string; descriptionBn: string }
> = {
  chal: {
    nameBn: "চাল",
    icon: "🍚",
    descriptionBn: "বিভিন্ন জাতের চালের আজকের পাইকারি ও খুচরা বাজার দর।",
  },
  dal: {
    nameBn: "ডাল",
    icon: "🌿",
    descriptionBn: "মসুর, মুগ, ছোলা ও অন্যান্য ডালের আজকের বাজার দর।",
  },
  tel: {
    nameBn: "তেল",
    icon: "🛢️",
    descriptionBn: "সরিষা, পাম ও অন্যান্য ভোজ্য তেলের আজকের বাজার দর।",
  },
  sobji: {
    nameBn: "সবজি",
    icon: "🥬",
    descriptionBn: "তাজা সবজির বাজারভিত্তিক সর্বশেষ দর ও ওঠানামা।",
  },
  mach: {
    nameBn: "মাছ",
    icon: "🐟",
    descriptionBn: "দেশি ও চাষের বিভিন্ন মাছের আজকের বাজার দর।",
  },
};

const CategoryDetailsPage = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}) => {
  const { slug } = await params;

  let products: IProduct[] = [];
  let category: Partial<ICategory> | null = null;

  try {
    const [resProducts, resCat] = await Promise.all([
      fetch(`${process.env.NEXT_PUBLIC_API_URL}/products?category=${slug}`, {
        cache: "no-store",
      }),
      fetch(`${process.env.NEXT_PUBLIC_API_URL}/categories/${slug}`, {
        cache: "no-store",
      }),
    ]);

    if (resProducts.ok) {
      products = await resProducts.json();
    }

    if (resCat.ok) {
      category = await resCat.json();
    }
  } catch (error) {
    console.error("Failed to load category page data:", error);
  }

  const fallback = CATEGORY_FALLBACK[slug] || {
    nameBn: slug,
    icon: "🛒",
    descriptionBn: "এই ক্যাটাগরির পণ্যের আজকের বাজার দর।",
  };

  const titleBn = category?.nameBn || products[0]?.categoryNameBn || fallback.nameBn;
  const iconBn = category?.icon || products[0]?.categoryIcon || fallback.icon;
  const descriptionBn = category?.descriptionBn || fallback.descriptionBn;

  return (
    <main className="min-h-screen w-full py-8 sm:py-10 bg-[#f3f6f4]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-5">
        {/* ব্যাক লিংক */}
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-500 hover:text-[#0a8738] transition-colors"
        >
          <ArrowLeft size={16} />
          <span>হোম পেজে ফিরে যান</span>
        </Link>

        {/* ১. টপ ক্যাটাগরি ব্যানার কার্ড */}
        <div className="bg-[#fbfcfb] rounded-3xl border border-slate-200/80 p-5 sm:p-7 shadow-[0_1px_3px_rgba(0,0,0,0.02)] flex items-center gap-4 sm:gap-6">
          {/* ক্যাটাগরি আইকন বক্স */}
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-[#e6f4ea] border border-emerald-200/50 flex items-center justify-center text-3xl sm:text-4xl shrink-0">
            {iconBn}
          </div>

          {/* ক্যাটাগরি টাইটেল ও বিবরণ */}
          <div className="flex flex-col gap-1.5">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                {titleBn}
              </h1>
              <span className="px-3 py-1 rounded-full bg-[#e6f4ea] text-[#0a8738] font-bold text-xs">
                মোট পণ্য: {products.length.toLocaleString("bn-BD")}টি
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 font-medium">
              {descriptionBn}
            </p>
          </div>
        </div>

        {/* ২. ক্যাটাগরি প্রোডাক্ট লিস্ট */}
        <CategoryProducts products={products} />
      </div>
    </main>
  );
};

export default CategoryDetailsPage;