"use client";

import { useEffect, useState } from "react";

// Single place to change the donation destination.
const DONATION_URL = "https://buy.stripe.com/9B63cv6JKa1g9Rb64Ngw001";
const STORAGE_KEY = "syzygy-donation-dismissed-at";
const SHOW_AFTER_MS = 45_000;
const HIDE_FOR_MS = 14 * 24 * 60 * 60 * 1000;

export default function DonationPopup() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let dismissedAt = 0;
    try {
      dismissedAt = Number(window.localStorage.getItem(STORAGE_KEY) ?? 0);
    } catch {
      // Storage can be blocked; fall through and show once per visit.
    }
    if (dismissedAt && Date.now() - dismissedAt < HIDE_FOR_MS) return;
    const timer = window.setTimeout(() => setVisible(true), SHOW_AFTER_MS);
    return () => window.clearTimeout(timer);
  }, []);

  function dismiss() {
    setVisible(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, String(Date.now()));
    } catch {
      // Ignore blocked storage.
    }
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Support Syzygy"
      className="fixed bottom-4 right-4 z-[2000] w-[calc(100%-2rem)] max-w-sm rounded-xl border border-indigo-500/30 bg-gray-900/95 p-4 shadow-2xl backdrop-blur-sm"
    >
      <button
        type="button"
        onClick={dismiss}
        aria-label="Close"
        className="absolute right-3 top-2 text-lg leading-none text-gray-500 hover:text-gray-200"
      >
        &times;
      </button>
      <p className="pr-6 text-sm font-semibold text-white">Syzygy is free to use</p>
      <p className="mt-1 text-xs leading-relaxed text-gray-400">
        If it helped you catch a transit, you can chip in to cover hosting and keep it running.
        The link opens a Stripe checkout from Tujiva ($10 per unit).
      </p>
      <div className="mt-3 flex items-center gap-3">
        <a
          href={DONATION_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={dismiss}
          className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-500"
        >
          Support Syzygy
        </a>
        <button
          type="button"
          onClick={dismiss}
          className="text-xs text-gray-500 hover:text-gray-300"
        >
          Maybe later
        </button>
      </div>
    </div>
  );
}
