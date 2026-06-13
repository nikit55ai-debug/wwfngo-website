import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Sora } from "next/font/google";
import "./globals.css";
import VolunteerModal from "@/components/VolunteerModal";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

// Display face — geometric, tech-leaning sans for bold headlines & the wordmark.
const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700", "800"],
});

const SITE_URL = "https://www.wwfngo.org";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Waste Pickers Welfare Foundation — When a Child Learns, an Entire Family Rises",
    template: "%s — Waste Pickers Welfare Foundation",
  },
  description:
    "Waste-picker children deserve a real education. Since 2014, the Waste Pickers Welfare Foundation has helped 500+ children move from vulnerability to opportunity across Delhi NCR — because when a child learns, an entire family rises.",
  keywords: [
    "Waste Pickers Welfare Foundation",
    "waste picker children education",
    "NGO Delhi NCR",
    "child education charity India",
    "donate education",
    "sanitation workers welfare",
    "community development",
  ],
  authors: [{ name: "Waste Pickers Welfare Foundation" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Waste Pickers Welfare Foundation",
    title: "When a Child Learns, an Entire Family Rises",
    description:
      "Helping waste-picker children across Delhi NCR move from vulnerability to opportunity through education. Founded 2014.",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "When a Child Learns, an Entire Family Rises",
    description:
      "Helping waste-picker children across Delhi NCR move from vulnerability to opportunity through education.",
  },
  category: "nonprofit",
};

export const viewport: Viewport = {
  themeColor: "#1b4de4",
  colorScheme: "light",
};

// Structured data so search engines understand this as a real NGO.
const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "NGO",
  name: "Waste Pickers Welfare Foundation",
  alternateName: "WWF NGO",
  url: SITE_URL,
  logo: `${SITE_URL}/icon.png`,
  description:
    "A national-level voluntary organization improving the lives of waste pickers and their families across Delhi NCR through education, healthcare, and community development.",
  foundingDate: "2014",
  founder: {
    "@type": "Person",
    name: "Late Shri Bali Charan",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "B-12A, Gali No. 2, East Nathu Colony, Shahdara",
    addressLocality: "Delhi",
    postalCode: "110093",
    addressCountry: "IN",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-9968125328",
    email: "contact@wwfngo.org",
    contactType: "customer service",
  },
  sameAs: [
    "https://www.facebook.com/",
    "https://twitter.com/",
    "https://www.instagram.com/",
    "https://www.linkedin.com/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${sora.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-paper text-ink">
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        {children}
        <VolunteerModal />
      </body>
    </html>
  );
}
