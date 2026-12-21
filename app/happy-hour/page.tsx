import type { Metadata } from "next";
import Link from "next/link";
import BlogBlocks from "@/components/blog/BlogBlocks";
import HeadSection from "@/components/HeadSection";
import BookTableSectionStandalone from "@/components/home/BookTableSectionStandalone";
import menuData from "@/components/menu/menuSection.json";
import { RESERVATION_URL } from "@/lib/reservation";

export const metadata: Metadata = {
  // absolute: the title already names the restaurant, so skip the layout suffix.
  title: { absolute: "Happy Hour in Downtown Calgary | Barcelona Tavern" },
  description:
    "Happy hour on Stephen Avenue, twice daily, Monday to Friday. $5 house lager and highballs, $7 wine and tapas from $4.50. Book your table in downtown Calgary.",
  alternates: {
    canonical: "/happy-hour",
  },
};

const TIMES = [
  { days: "Monday to Friday", slots: ["2 PM – 6 PM", "9 PM – Close"] },
  { days: "Weekends & Holidays", slots: ["12 PM – 6 PM"] },
];

const INTRO = [
  "Finish work, meet your friends and start with a few plates. Barcelona Tavern's happy hour on 8 Ave SW brings shareable tapas, beer, wine and highballs to the table twice a day from Monday to Friday, with afternoon times on weekends and holidays too. Find us at 318 8 Ave SW, in the heart of downtown Calgary.",
];

const FAQ = [
  "## FAQs",
  "### What time is happy hour at Barcelona Tavern?",
  "Monday to Friday, from 2 PM to 6 PM and again from 9 PM until close. On weekends and holidays, from 12 PM to 6 PM.",
  "### Is there food on the happy hour menu?",
  "Yes. There are shareable plates such as tacos, patatas bravas, Nashville chicken sliders and oysters, along with drinks.",
  "### Can I book a table for happy hour?",
  "Yes. You can [reserve a table](" + RESERVATION_URL + ") online.",
  "### Can I bring a large group?",
  "Yes. Tell us about your group on our [events page](/events/) and we will help you plan it.",
];

export default function HappyHourPage() {
  return (
    <>
      <HeadSection
        title="Happy Hour in Downtown Calgary"
        bgImg="/images/drinks3.jpg"
      />

      <section className="bg-white px-6 py-16 md:px-10 lg:px-16">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-4 md:grid-cols-2">
            {TIMES.map(({ days, slots }) => (
              <div
                key={days}
                className="border border-gray-200 px-6 py-8 text-center"
              >
                <p className="font-jost text-sm font-semibold uppercase tracking-[0.2em] text-amber-600">
                  {days}
                </p>
                <div className="mt-3 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 font-serif text-3xl text-[#111]">
                  {slots.map((slot) => (
                    <p key={slot}>{slot}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="font-jost mt-12 space-y-6 text-base leading-8 text-[#444] md:text-lg">
            <BlogBlocks blocks={INTRO} />
          </div>

          {/* Items and prices come from the menu page data, so they stay in sync. */}
          <div className="mt-14 md:columns-2 md:gap-16">
            {menuData.HAPPY_HOURS.map((section) => (
              <div key={section.category} className="mb-12 break-inside-avoid">
                <h2 className="border-b border-gray-100 pb-4 text-xl font-bold uppercase tracking-[0.1em] text-amber-600 md:text-2xl">
                  {section.category}
                </h2>
                <ul className="mt-8 space-y-8">
                  {section.items.map((item) => (
                    <li key={item.name} className="font-jost">
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="text-base capitalize tracking-wide text-[#3B2417] md:text-xl">
                          {item.name.toLowerCase()}
                        </h3>
                        <span className="text-base font-light italic text-[#3B2417] md:text-xl">
                          {item.price}
                        </span>
                      </div>
                      {item.description ? (
                        <p className="mt-2 text-[15px] leading-6 text-gray-600">
                          {item.description}
                        </p>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-4 md:mt-10">
            <Link
              href={RESERVATION_URL}
              target="_blank"
              className="bg-amber-600 px-8 py-4 text-sm font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-amber-500"
            >
              Book your table
            </Link>
            <Link
              href="/menu/"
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
