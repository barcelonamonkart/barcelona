import type { Metadata } from "next";
import HeadSection from "@/components/HeadSection";
import BookTableSectionStandalone from "@/components/home/BookTableSectionStandalone";
import MenuSection from "@/components/menu/MenuSection";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Tapas, Paella & Cocktail Menu in Calgary",
  description:
    "Explore Barcelona Tavern's menu of bold small plates, handcrafted cocktails, and seasonal dishes in downtown Calgary.",
  alternates: {
    canonical: "/menu",
  },
};

export default function page() {
  return (
    <>
      <HeadSection title="Our menu" srSuffix="of tapas, paella and cocktails in Calgary" bgImg="/images/menu.webp" />
      <Suspense fallback={<div>Loading menu...</div>}>
        <MenuSection />
      </Suspense>
      <BookTableSectionStandalone />
    </>
  );
}
