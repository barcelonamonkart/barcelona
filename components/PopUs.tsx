"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

type PopupPoster = {
  src: string;
  alt: string;
  href?: string; // leave out for a poster that is not a link
  ratio: number; // width / height of the image
};

const weekly = (src: string, alt: string): PopupPoster => ({
  src,
  alt,
  href: "/menu/?tab=HAPPY_HOURS",
  ratio: 1,
});

// Index = Date.getDay() (0 = Sunday). No popup on weekends.
const WEEKLY_POSTERS: Record<number, PopupPoster> = {
  1: weekly("/weeklyFeatures/monday.webp", "Monday Weekly Feature"),
  2: weekly("/weeklyFeatures/tuesday.webp", "Tuesday Weekly Feature"),
  3: weekly("/weeklyFeatures/wednesday.webp", "Wednesday Weekly Feature"),
  4: weekly("/weeklyFeatures/thurday.webp", "Thursday Weekly Feature"),
  5: weekly("/weeklyFeatures/friday.webp", "Friday Weekly Feature"),
};

// The holiday hours poster replaces the weekly one on these dates only
// (Calgary time): Dec 24, 25 and 26, then Dec 31 and Jan 1.
const HOLIDAY_DATES = [
  "2026-12-24",
  "2026-12-25",
  "2026-12-26",
  "2026-12-31",
  "2027-01-01",
];
const HOLIDAY_POSTER: PopupPoster = {
  src: "/weeklyFeatures/holidayHours.webp",
  alt: "Barcelona Tavern holiday hours: December 24 open 11 AM to 3 PM, December 25 closed, December 26 opening at 8 PM for Latin Night, January 1 closed",
  ratio: 1080 / 1350,
};

const getPosterForToday = (): PopupPoster | undefined => {
  const now = new Date();
  // en-CA formats as YYYY-MM-DD.
  const calgaryDate = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Edmonton",
  }).format(now);

  return HOLIDAY_DATES.includes(calgaryDate)
    ? HOLIDAY_POSTER
    : WEEKLY_POSTERS[now.getDay()];
};

export default function Popup() {
  const [isOpen, setIsOpen] = useState(false);
  const [poster, setPoster] = useState<PopupPoster | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      const todaysPoster = getPosterForToday();
      if (!todaysPoster) return;
      setPoster(todaysPoster);
      setIsOpen(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  if (!isOpen || !poster) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 p-3 sm:p-5"
      onClick={() => setIsOpen(false)}
    >
      <div
        className="relative w-full overflow-hidden"
        // Keep the whole poster on screen: its height stays within 70% of the
        // screen height (same as the square weekly posters), whatever its shape.
        style={{ maxWidth: `min(95vw, ${poster.ratio * 70}vh, 800px)` }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button - Top Right */}
        <button
          onClick={() => setIsOpen(false)}
          className="cursor-pointer absolute right-1 top-1 sm:right-2 sm:top-3 z-20 flex h-12 w-12 items-center justify-center rounded-full text-4xl font-medium md:font-bold leading-none text-white transition hover:bg-black/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black"
        >
          &times;
        </button>

        {/* Poster image. It links somewhere only when the poster has an href. */}
        {(() => {
          const image = (
            <Image
              src={poster.src}
              alt={poster.alt}
              fill
              priority
              sizes="(max-width: 640px) 95vw, 420px"
              className="object-contain"
            />
          );

          return poster.href ? (
            <Link
              href={poster.href}
              onClick={() => setIsOpen(false)}
              className="relative block w-full cursor-pointer"
              style={{ aspectRatio: poster.ratio }}
            >
              {image}
            </Link>
          ) : (
            <div
              className="relative block w-full"
              style={{ aspectRatio: poster.ratio }}
            >
              {image}
            </div>
          );
        })()}
      </div>
    </div>
  );
}
