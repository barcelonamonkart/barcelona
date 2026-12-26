import type { Metadata } from "next";
import HeadSection from "@/components/HeadSection";
import BookTableSectionStandalone from "@/components/home/BookTableSectionStandalone";
import MenuSection from "@/components/menu/MenuSection";
import { Suspense } from "react";

export const metadata: Metadata = {
  // absolute: the title already names the restaurant, so skip the layout suffix.
  title: { absolute: "Menu: Tapas, Paella & Pizza | Barcelona Tavern Calgary" },
  description:
    "Browse the Barcelona Tavern menu on Stephen Avenue: breakfast, tapas, paella, wood-fired pizza and steaks. Book your table in downtown Calgary.",
  alternates: {
    canonical: "/menu",
  },
};

export default function page() {
  return (
    <>
      <HeadSection title="Our menu" srSuffix="of tapas, paella and cocktails in Calgary" bgImg="/images/menu.webp" />
      <section className="bg-white px-6 pt-16 md:px-12 lg:px-24">
        <p className="font-jost mx-auto max-w-4xl text-center text-base leading-8 text-[#444] md:text-lg">
          Barcelona Tavern is located in the center of downtown Calgary, on
          Stephen Avenue (at 318 8 Ave SW). We serve Spanish-inspired dishes
          that can be shared among guests. Our menu is based on tapas, paellas,
          and wood-fired pizzas; however, we also offer Alberta steaks, fresh
          pasta and some Spanish desserts. Guests can choose to order several
          small plates to share as a group or have an entire meal. Whether you
          are visiting for lunch, a team dinner or having drinks after work,
          there will be something to share.
        </p>
      </section>
      <Suspense fallback={<div>Loading menu...</div>}>
        <MenuSection />
      </Suspense>
      <BookTableSectionStandalone />
    </>
  );
}
