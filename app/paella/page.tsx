import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BlogBlocks from "@/components/blog/BlogBlocks";
import HeadSection from "@/components/HeadSection";
import BookTableSectionStandalone from "@/components/home/BookTableSectionStandalone";
import { RESERVATION_URL } from "@/lib/reservation";

export const metadata: Metadata = {
  // absolute: the title already names the restaurant, so skip the layout suffix.
  title: { absolute: "Authentic Spanish Paella in Calgary | Barcelona Tavern" },
  description:
    "Discover authentic Valencian paella in downtown Calgary at Barcelona Tavern. Enjoy traditional saffron rice, crispy socarrat and Spanish flavours. Book a table!",
  alternates: {
    canonical: "/paella",
  },
};

// TODO: swap for a photo of the paella when the client supplies one.
const PAELLA_IMAGE = {
  src: "/images/food.jpg",
  alt: "Friends sharing plates at a table at Barcelona Tavern in downtown Calgary",
  width: 1170,
  height: 780,
};

const INTRO = [
  "Paella is a rice dish from Valencia. It is made with rice cooked in saffron, along with various proteins, to create a crust on the bottom of the pan called the socarrat. At Barcelona Tavern in downtown Calgary, you can sample a true Valencian paella, prepared in the traditional way to be shared at the table.",
  "More than just a food, paella is a reflection of many aspects of Spanish culture, including patience and hospitality. No matter if you've eaten Spanish food before or not, you should give paella a try.",
  "If you're in Calgary and want to try real paella, make a reservation at Barcelona Tavern downtown. Get together with some friends to order a pan to share. That's the best way to enjoy this dish.",
];

const FAQ = [
  "## Frequently asked questions",
  "### What is paella traditionally made with?",
  "Paella traditionally is made using short grain rice, saffron, and olive oil, along with various meats and/or seafood. Which meats are used varies by region. Some may include rabbit and chicken.",
  "### What is the socarrat in paella?",
  "Socarrat is the layer of rice that gets very crispy and caramelized on the bottom of the pan when cooking paella. True paella should have socarrat.",
  "### Is paella meant to be shared?",
  "Yes. Paella is traditionally served as a communal dish, meant to be shared among a group rather than plated as an individual entree.",
  "### Where can I find authentic paella in Calgary?",
  "Barcelona Tavern, located downtown, serves paella prepared using traditional Spanish techniques, making it a solid option for diners seeking an authentic experience.",
];

export default function PaellaPage() {
  return (
    <>
      <HeadSection title="Paella Calgary" bgImg="/images/food2.jpg" />

      <section className="bg-white px-6 py-16 md:px-10 lg:px-16">
        <div className="mx-auto max-w-4xl">
          <div className="font-jost space-y-6 text-base leading-8 text-[#444] md:text-lg">
            <BlogBlocks blocks={INTRO} />
          </div>

          <Image
            src={PAELLA_IMAGE.src}
            alt={PAELLA_IMAGE.alt}
            width={PAELLA_IMAGE.width}
            height={PAELLA_IMAGE.height}
            className="mt-12 h-auto w-full object-cover"
          />

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href={RESERVATION_URL}
              target="_blank"
              className="bg-amber-600 px-8 py-4 text-sm font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-amber-500"
            >
              Book your table
            </Link>
            <Link
              href="/menu/?tab=FOOD"
              className="border border-gray-900 px-8 py-4 text-sm font-bold uppercase tracking-[0.2em] text-gray-900 transition-colors hover:border-amber-600 hover:text-amber-600"
            >
              View full menu
            </Link>
          </div>

          <div className="font-jost mt-16 space-y-6 text-base leading-8 text-[#444] md:text-lg">
            <BlogBlocks blocks={FAQ} />
          </div>
        </div>
      </section>

      <BookTableSectionStandalone />
    </>
  );
}
