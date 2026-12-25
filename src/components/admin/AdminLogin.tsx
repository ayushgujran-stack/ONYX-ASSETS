"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Lock, ArrowRight, ArrowLeft } from "lucide-react";

export function AdminLogin() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || "Invalid passcode.");
        setLoading(false);
        return;
      }
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f5f5] text-[#000000] flex flex-col justify-between p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 max-w-5xl w-full mx-auto pt-2">
        <span className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.18em] text-[#4b2e83] font-semibold">
          ONYX • OWNER CONSOLE
        </span>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.14em] text-[#404040] hover:text-[#000000] transition-colors min-h-[40px]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Public Site</span>
        </Link>
      </div>

      <div className="max-w-md w-full mx-auto bg-white border border-[#eaeaea] rounded-2xl p-6 sm:p-10">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#4b2e83] mb-3">
          <Lock className="w-3.5 h-3.5" />
          <span>Private Access</span>
        </div>

        <h1 className="text-2xl font-serif font-light text-[#000000] tracking-tight mb-2">
          Sign in to Onyx CMS
        </h1>
        <p className="text-sm text-[#404040] leading-relaxed mb-6">
          Enter your owner passcode to manage residences, visual gallery plates, testimonials, FAQs, and viewing inquiries.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="admin-passcode"
              className="block text-[11px] font-mono uppercase tracking-[0.16em] text-[#404040] mb-1.5"
            >
              Owner Passcode
            </label>
            <input
              id="admin-passcode"
              type="password"
              required
              autoFocus
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter passcode"
              className="w-full px-3.5 py-3 text-base sm:text-sm bg-[#fafafa] border border-[#d4d4d4] rounded-lg text-[#000000] focus:outline-none focus:border-[#4b2e83]"
            />
          </div>

          {error && (
            <p className="text-xs text-red-600 font-medium">{error}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-lg bg-[#4b2e83] text-white text-xs font-mono uppercase tracking-[0.16em] hover:bg-[#3b2269] transition-colors disabled:opacity-50"
          >
            <span>{loading ? "Verifying..." : "Enter Console"}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>

      <div className="text-center text-[11px] font-mono text-[#737373] pb-2">
        Protected by HTTP-only signed session
      </div>
    </div>
  );
}
