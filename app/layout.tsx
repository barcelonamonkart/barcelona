import type { Metadata } from "next";
import FooterSection from "@/components/FooterSection";
import GlobalBackToTop from "@/components/GlobalBackToTop";
import Header from "@/components/Header";
import PageTransitions from "@/components/PageTransitions";
import SmoothScroll from "@/components/SmoothScroll";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import Popup from "@/components/PopUs";
import { RESERVATION_URL } from "@/lib/reservation";
import Preloader from "@/components/Preloader";
import XmasOverlays from "@/components/christmas/XmasOverlays";

const HOME_TITLE = "Barcelona Tavern | Spanish Tapas & Cocktails in Calgary";
const HOME_DESCRIPTION =
  "Discover Spanish-inspired tapas, seafood paella, handcrafted cocktails and happy hour at Barcelona Tavern in downtown Calgary. Book your table today!";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.barcelonatavern.ca"),
  title: {
    default: HOME_TITLE,
    template: "%s | Barcelona Tavern",
  },
  description: HOME_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Barcelona Tavern",
    "Calgary restaurant",
    "Downtown Calgary bar",
    "Barcelona Tavern Calgary",
    "Calgary cocktails",
    "Calgary bar",
    "private dining Calgary",
    "Calgary events venue",
    "Calgary menu",
  ],
  applicationName: "Barcelona Tavern",
  category: "restaurant",
  authors: [{ name: "Barcelona Tavern" }],
  creator: "Barcelona Tavern",
  publisher: "Barcelona Tavern",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    siteName: "Barcelona Tavern",
    type: "website",
    locale: "en_CA",
    url: "https://www.barcelonatavern.ca",
    images: [
      {
        url: "/interior1.jpg",
        width: 1200,
        height: 630,
        alt: "Barcelona Tavern dining and cocktail experience",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: ["/interior1.jpg"],
  },
  verification: {
    google: "sMdiLqIbg2kPCBiLtrLNvHvp_J54FcKYYJR-ll7kcD8",
  },
};

const restaurantJsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "@id": "https://www.barcelonatavern.ca/#restaurant",
  name: "Barcelona Tavern",
  image: "https://www.barcelonatavern.ca/interior1.jpg",
  url: "https://www.barcelonatavern.ca",
  telephone: "+1-403-265-6555",
  email: "events@barcelonatavern.com",
  priceRange: "$$",
  servesCuisine: ["Spanish", "Tapas", "Cocktail Bar", "North American"],
  hasMenu: "https://www.barcelonatavern.ca/menu/",
  acceptsReservations: RESERVATION_URL,
  address: {
    "@type": "PostalAddress",
    streetAddress: "318 8 Ave SW",
    addressLocality: "Calgary",
    addressRegion: "AB",
    postalCode: "T2P 2Y9",
    addressCountry: "CA",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday"],
      opens: "11:00",
      closes: "23:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "07:00",
      closes: "23:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday"],
      opens: "16:00",
      closes: "02:00",
    },
  ],
  sameAs: [
    "https://www.instagram.com/barcelonatavern/",
    "https://www.facebook.com/barcelonatavern/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd) }}
        />
        <Preloader />
        <XmasOverlays />
        <SmoothScroll />
        <PageTransitions />
        <Header />
        <Popup />
        {children}
        <FooterSection />
        <GlobalBackToTop />
      </body>
      <GoogleAnalytics gaId="G-MVXQ1TY04F" />
    </html>
  );
}
