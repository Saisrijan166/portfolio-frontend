"use client";

import Link from "next/link";

export default function PortfolioNotFoundScreen({
  username,
  detail,
}: {
  username?: string;
  detail?: string | null;
}) {
  return (
    <div className="flex min-h-screen w-screen items-center justify-center bg-[radial-gradient(circle_at_top,#27272a_0%,#09090b_55%,#020617_100%)] px-6 text-white">
      <div className="w-full max-w-xl rounded-[28px] border border-white/10 bg-white/6 p-8 text-center shadow-[0_30px_80px_rgba(0,0,0,0.45)] backdrop-blur-2xl">
        <div className="mx-auto mb-4 inline-flex rounded-full border border-orange-400/30 bg-orange-400/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-orange-200">
          Portfolio Unavailable
        </div>
        <h1 className="text-3xl font-semibold tracking-tight text-white">
          {username ? `@${username} was not found` : "Portfolio not found"}
        </h1>
        <p className="mt-3 text-sm leading-6 text-white/70">
          {detail && detail !== "User not found"
            ? detail
            : "The requested portfolio does not exist or is not available right now."}
        </p>
        <div className="mt-6">
          <Link
            href="/login"
            className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/16"
          >
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
}
