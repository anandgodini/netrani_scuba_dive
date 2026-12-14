import type { Metadata } from "next";
import { Antonio, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import MotionProvider from "@/components/motion/MotionProvider";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const antonio = Antonio({
  variable: "--font-antonio",
  subsets: ["latin"],
  display: "swap",
  weight: ["700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Netrani Scuba Dive | Netrani Island & Murudeshwar Scuba Diving",
  description:
    "Explore Netrani Island scuba diving from Murudeshwar with Netrani Scuba Dive. Packages start from ₹1,999 (Intro Try Dive) and ₹3,500 (Deep Reef Dive) with 1:1 certified instructor guidance.",
  keywords: [
    "Netrani Scuba Dive",
    "Netrani Island scuba diving",
    "Scuba diving in Murudeshwar",
    "Intro scuba try dive Murudeshwar",
    "Netrani scuba packages",
    "Scuba diving in Karnataka",
  ],
  metadataBase: new URL("https://www.netraniscubadive.in"),
  openGraph: {
    title: "Netrani Scuba Dive | Netrani Island & Murudeshwar Scuba Diving",
    description:
      "Book Netrani Island scuba diving from Murudeshwar. Verified packages from ₹1,999 (Intro Try Dive) and ₹3,500 (Full Netrani Dive) with 1:1 beginner guidance.",
    url: "https://www.netraniscubadive.in",
    siteName: "Netrani Scuba Dive",
    images: [
      {
        url: "/hero.webp",
        width: 1200,
        height: 630,
        alt: "Netrani Scuba Dive at Netrani Island coral reef with certified instructors",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Netrani Scuba Dive | Packages & Netrani Island Booking",
    description:
      "Discover Netrani Island scuba diving from Murudeshwar with packages starting at ₹1,999, certified 1:1 beginner instruction, and transparent inclusions.",
    images: ["/hero.webp"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${antonio.variable} antialiased`}
    >
      <head>
        {/* Google tag (gtag.js) */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-PWJS828Z4V"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'G-PWJS828Z4V');
`,
          }}
        />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link
          rel="alternate"
          type="text/plain"
          href="/llms.txt"
          title="LLM Business Information"
        />
      </head>
      <body className="bg-[#ffffff] text-[#000000] min-h-screen flex flex-col font-sans selection:bg-[#4da2ff] selection:text-[#ffffff] antialiased">
        <MotionProvider>
          <Navbar />
          {children}
          <Analytics />
          <SpeedInsights />
          <FloatingWhatsApp />
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
