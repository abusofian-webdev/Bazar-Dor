"use client";

import React, { useState } from "react";
import {
  Button,
  Card,
  FieldError,
  Form,
  Input,
  Label,
  Separator,
  TextField,
} from "@heroui/react";
import { Eye, EyeOff, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { signIn, signUp } from "@/lib/auth-client";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function SignUpPage() {
  const [isVisible, setIsVisible] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPasswordError("");

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    if (data.password !== data.confirmPassword) {
      setPasswordError("পাসওয়ার্ড দুটি মিলছে না!");
      return;
    }

    // console.log("Sign Up Data:", data);
    const { data: resData, error } = await signUp.email({
      email: data.email as string, // user email address
      password: data.password as string, // user password -> min 8 characters by default
      name: data.name as string, // user display name
    });
    // console.log(resData, error);
    if (resData?.user.name) {
      toast.success("Account Created Successfully, Login to continue");
      router.push("/sign-in");
    }
  };

  const handleGoogleSignIn = async () => {
    const data = await signIn.social({
      provider: "google",
    });
    console.log(data);
  };

  const handleGithubSignIn = async () => {
    const data = await signIn.social({
      provider: "github",
    });
    console.log(data);
  };

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-[#f6f8f5] px-4 py-10">
      {/* Header Section */}
      <div className="flex flex-col items-center text-center gap-1.5 mb-6">
        <h1 className="text-2xl sm:text-[28px] font-bold text-[#111827] tracking-tight">
          অ্যাকাউন্ট তৈরি করুন
        </h1>
        <p className="text-xs sm:text-sm text-[#6b7280]">
          বিনা খরচে সাইন আপ করে সব বিস্তারিত দাম দেখুন।
        </p>
      </div>

      {/* Form Card */}
      <Card className="w-full max-w-107 p-6 sm:p-7 rounded-xl border border-[#e5e7eb] bg-white shadow-[0_2px_10px_rgba(0,0,0,0.03)]">
        <Card.Content className="flex flex-col gap-4 p-0">
          <Form onSubmit={handleSubmit} className="flex flex-col gap-4">
            {/* Name Field */}
            <TextField
              name="name"
              type="text"
              isRequired
              className="flex flex-col gap-1.5 w-full"
            >
              <Label className="text-xs sm:text-[13px] font-semibold text-[#374151]">
                নাম
              </Label>
              <Input
                placeholder="যেমন: রহিম উদ্দিন"
                className="w-full h-10 px-3.5 rounded-lg bg-white border border-[#d1d5db] text-sm text-[#111827] placeholder:text-[#9ca3af] hover:border-[#9ca3af] focus:border-[#0a8738] focus:ring-2 focus:ring-[#0a8738]/15 focus:outline-none transition-all"
              />
              <FieldError className="text-xs text-red-600" />
            </TextField>

            {/* Email Field */}
            <TextField
              name="email"
              type="email"
              isRequired
              className="flex flex-col gap-1.5 w-full"
            >
              <Label className="text-xs sm:text-[13px] font-semibold text-[#374151]">
                ইমেইল
              </Label>
              <Input
                placeholder="you@example.com"
                className="w-full h-10 px-3.5 rounded-lg bg-white border border-[#d1d5db] text-sm text-[#111827] placeholder:text-[#9ca3af] hover:border-[#9ca3af] focus:border-[#0a8738] focus:ring-2 focus:ring-[#0a8738]/15 focus:outline-none transition-all"
              />
              <FieldError className="text-xs text-red-600" />
            </TextField>

            {/* Password Field */}
            <TextField
              name="password"
              type={isVisible ? "text" : "password"}
              minLength={6}
              isRequired
              className="flex flex-col gap-1.5 w-full"
            >
              <Label className="text-xs sm:text-[13px] font-semibold text-[#374151]">
                পাসওয়ার্ড
              </Label>
              <div className="relative flex items-center">
                <Input
                  placeholder="কমপক্ষে ৮ অক্ষর"
                  className="w-full h-10 pl-3.5 pr-10 rounded-lg bg-white border border-[#d1d5db] text-sm text-[#111827] placeholder:text-[#9ca3af] hover:border-[#9ca3af] focus:border-[#0a8738] focus:ring-2 focus:ring-[#0a8738]/15 focus:outline-none transition-all"
                />
                <button
                  type="button"
                  onClick={() => setIsVisible((prev) => !prev)}
                  className="absolute right-3 text-[#6b7280] hover:text-[#111827] focus:outline-none transition-colors"
                  aria-label="Toggle password visibility"
                >
                  {isVisible ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              <FieldError className="text-xs text-red-600" />
            </TextField>

            {/* Confirm Password Field */}
            <TextField
              name="confirmPassword"
              type={isVisible ? "text" : "password"}
              isRequired
              isInvalid={!!passwordError}
              className="flex flex-col gap-1.5 w-full"
            >
              <Label className="text-xs sm:text-[13px] font-semibold text-[#374151]">
                পাসওয়ার্ড নিশ্চিত করুন
              </Label>
              <Input
                placeholder="আবার লিখুন"
                className="w-full h-10 px-3.5 rounded-lg bg-white border border-[#d1d5db] text-sm text-[#111827] placeholder:text-[#9ca3af] hover:border-[#9ca3af] focus:border-[#0a8738] focus:ring-2 focus:ring-[#0a8738]/15 focus:outline-none transition-all"
              />
              {passwordError ? (
                <span className="text-xs text-red-600">{passwordError}</span>
              ) : (
                <FieldError className="text-xs text-red-600" />
              )}
            </TextField>

            {/* Register Submit Button */}
            <Button
              type="submit"
              variant="primary"
              className="w-full h-10 mt-1 rounded-lg bg-[#0a8738] hover:bg-[#086e2d] text-white font-semibold text-sm shadow-none transition-colors cursor-pointer"
            >
              অ্যাকাউন্ট তৈরি করুন
            </Button>
          </Form>

          {/* Divider with "অথবা" */}
          <div className="w-full flex items-center gap-3 my-0.5">
            <Separator className="flex-1 bg-[#e5e7eb]" />
            <span className="text-xs text-[#6b7280]">অথবা</span>
            <Separator className="flex-1 bg-[#e5e7eb]" />
          </div>

          {/* Social Sign Up Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <Button
              type="button"
              onClick={handleGoogleSignIn}
              variant="outline"
              className="w-full h-10 flex items-center justify-center gap-2 rounded-lg border border-[#d1d5db] bg-white hover:bg-[#f9fafb] text-[#111827] font-medium text-xs sm:text-[13px] shadow-none transition-colors cursor-pointer"
            >
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              <span>Google দিয়ে চালিয়ে যান</span>
            </Button>

            <Button
              type="button"
              onClick={handleGithubSignIn}
              variant="outline"
              className="w-full h-10 flex items-center justify-center gap-2 rounded-lg border border-[#d1d5db] bg-white hover:bg-[#f9fafb] text-[#111827] font-medium text-xs sm:text-[13px] shadow-none transition-colors cursor-pointer"
            >
              <svg
                className="w-4 h-4 shrink-0 text-[#111827]"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
              </svg>
              <span>GitHub দিয়ে চালিয়ে যান</span>
            </Button>
          </div>

          {/* Sign In Link */}
          <p className="text-center text-xs text-[#6b7280] pt-1">
            অ্যাকাউন্ট আছে?{" "}
            <Link
              href="/sign-in"
              className="text-[#0a8738] font-semibold hover:underline"
            >
              সাইন ইন করুন
            </Link>
          </p>
        </Card.Content>
      </Card>

      {/* Back to Home Link */}
      <Link
        href="/"
        className="mt-5 inline-flex items-center gap-1.5 text-xs text-[#6b7280] hover:text-[#111827] transition-colors"
      >
        <ArrowLeft size={13} />
        <span>হোম পেজে ফিরে যান</span>
      </Link>
    </div>
  );
}