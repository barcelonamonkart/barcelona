import type { Metadata } from "next";
import ContactSection from "@/components/ContactSection";
import EventsBooking from "@/components/events/EventsBooking";
import HeadSection from "@/components/HeadSection";
import BookTableSectionStandalone from "@/components/home/BookTableSectionStandalone";

export const metadata: Metadata = {
  // absolute: the title already names the restaurant, so skip the layout suffix.
  title: {
    absolute: "Private Events & Group Dining in Calgary | Barcelona Tavern",
  },
  description:
    "Host your birthday, rehearsal dinner or office party at Barcelona Tavern on Stephen Avenue. Private dining for 12 to 100+ guests in downtown Calgary.",
  alternates: {
    canonical: "/events",
  },
};

export default function page() {
  return (
    <>
      <HeadSection title="Private Events" bgImg="/images/private_dining.webp"/>
      <EventsBooking /> 
      <ContactSection />
      {/* <BookTableSectionStandalone /> */}
    </>
  );
}
