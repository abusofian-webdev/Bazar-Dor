"use client";

import React, { useEffect, useState } from "react";
import {
  Avatar,
  Button,
  Dropdown,
  ProgressCircle,
  Separator,
} from "@heroui/react";
import Link from "next/link";
import { signOut, useSession } from "@/lib/auth-client";
import { ICategory } from "@/types/type";
import { usePathname, useRouter } from "next/navigation";
import { ChevronDown, ShoppingCart } from "lucide-react";
import toast from "react-hot-toast";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [categories, setCategories] = useState<ICategory[]>([]);

  const formattedDate = new Date().toLocaleDateString("bn-BD", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL;
        if (!apiUrl) return;

        const res = await fetch(`${apiUrl}/categories`);
        if (!res.ok) return;

        const contentType = res.headers.get("content-type") || "";
        if (!contentType.includes("application/json")) return;

        const data = await res.json();
        if (Array.isArray(data)) {
          setCategories(data);
        }
      } catch (error) {
        console.error("Failed to fetch categories:", error);
      }
    };
    fetchCategories();
  }, []);

  const { data, isPending } = useSession();

  const handleSignOut = async () => {
    await signOut();
    toast.success("সাইন আউট সম্পন্ন হয়েছে");
    router.push("/sign-in");
    router.refresh();
  };

  return (
    <header className="w-full bg-white border-b border-slate-200/80 sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Top Row: Brand & Auth Buttons */}
        <div className="flex items-center justify-between py-3.5 gap-3">
          {/* Left: Green Logo Box & Date */}
          <div className="flex flex-col gap-1.5 min-w-0">
            <Link href="/" className="inline-flex items-center gap-3 w-fit group">
              <div className="w-11 h-11 rounded-2xl bg-[#0a8738] group-hover:bg-[#086e2d] text-white flex items-center justify-center shadow-sm transition-colors shrink-0">
                <ShoppingCart className="w-5 h-5" strokeWidth={2.2} />
              </div>

              <span className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight truncate">
                বাজার দর
              </span>
            </Link>

            <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
              <span role="img" aria-label="calendar">
                🗓️
              </span>
              <span className="truncate">{formattedDate}</span>
            </div>
          </div>

          {/* Right: User Profile Dropdown or Sign In / Sign Up */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {isPending ? (
              <ProgressCircle aria-label="Loading" value={60}>
                <ProgressCircle.Track>
                  <ProgressCircle.TrackCircle />
                  <ProgressCircle.FillCircle />
                </ProgressCircle.Track>
              </ProgressCircle>
            ) : data?.user?.name ? (
              <Dropdown>
                <Button
                  variant="secondary"
                  aria-label="User Menu"
                  className="h-auto px-2.5 py-1.5 rounded-2xl bg-transparent hover:bg-slate-100/80 border border-transparent hover:border-slate-200/70 flex items-center gap-2.5 transition-all"
                >
                  <Avatar className="w-9 h-9 rounded-xl shrink-0">
                    <Avatar.Image
                      alt={data.user.name}
                      src={data.user.image || undefined}
                      className="w-full h-full object-cover"
                    />
                    <Avatar.Fallback className="w-full h-full rounded-xl bg-[#0a8738] text-white font-bold text-sm flex items-center justify-center">
                      {data.user.name.slice(0, 1).toUpperCase()}
                    </Avatar.Fallback>
                  </Avatar>

                  <span className="text-sm font-bold text-slate-800 max-w-24 sm:max-w-36 truncate">
                    {data.user.name}
                  </span>

                  <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
                </Button>

                <Dropdown.Popover>
                  <Dropdown.Menu
                    onAction={(key) => console.log(`Selected: ${key}`)}
                  >
                    <Dropdown.Item id="profile" textValue="প্রোফাইল">
                      <Link href="/profile" className="w-full block">
                        প্রোফাইল
                      </Link>
                    </Dropdown.Item>
                    <Dropdown.Item
                      id="update-profile"
                      textValue="আপডেট প্রোফাইল"
                    >
                      <Link
                        href="/profile/update-profile"
                        className="w-full block"
                      >
                        আপডেট প্রোফাইল
                      </Link>
                    </Dropdown.Item>

                    <Dropdown.Item id="sign-out" textValue="সাইন আউট">
                      <button
                        type="button"
                        onClick={handleSignOut}
                        className="w-full text-left text-red-600 font-medium cursor-pointer"
                      >
                        সাইন আউট
                      </button>
                    </Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown.Popover>
              </Dropdown>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href="/sign-in"
                  className="inline-flex items-center justify-center h-9 px-3 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 hover:text-[#0a8738] hover:bg-slate-50 transition-colors"
                >
                  সাইন ইন
                </Link>

                <Link
                  href="/sign-up"
                  className="inline-flex items-center justify-center h-9 sm:h-10 px-4 sm:px-5 rounded-xl bg-[#0a8738] hover:bg-[#086e2d] text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors"
                >
                  সাইন আপ
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Middle Divider */}
        <Separator className="w-full bg-slate-100" />

        {/* Bottom Row: Dynamic Categories Navigation */}
        <nav
          aria-label="Category Navigation"
          className="flex items-center gap-5 sm:gap-8 py-2.5 overflow-x-auto no-scrollbar"
        >
          {categories.map((cat) => {
            const isActive =
              pathname === `/${cat.slug}` ||
              pathname === `/category/${cat.slug}`;

            const categoryIcon = cat.slug === "dal" ? "🌿" : cat.icon;

            return (
              <Link
                key={cat.id}
                href={`/category/${cat.slug}`}
                title={cat.descriptionBn}
                className={`flex items-center gap-1.5 text-xs sm:text-sm font-medium whitespace-nowrap py-1 transition-colors ${
                  isActive
                    ? "text-[#0a8738] font-semibold"
                    : "text-slate-700 hover:text-[#0a8738]"
                }`}
              >
                <span className="text-base leading-none">{categoryIcon}</span>
                <span>{cat.nameBn}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}