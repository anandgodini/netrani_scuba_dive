import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Netrani Scuba Diving Gallery: Underwater Dive Photos",
  description:
    "Explore underwater scuba diving photos from Netrani Island, Murudeshwar. See coral reefs, marine life, and guided dive scenes.",
  keywords: [
    "Netrani scuba diving gallery",
    "Netrani Island underwater photos",
    "Murudeshwar scuba diving photos",
    "underwater dive photos Netrani",
    "Netrani coral reef images",
    "Murudeshwar diving pictures",
  ],
  alternates: {
    canonical: "https://www.netraniscubadive.in/gallery",
  },
  openGraph: {
    title: "Netrani Scuba Diving Gallery: Underwater Dive Photos",
    description:
      "Explore underwater scuba diving photos from Netrani Island, Murudeshwar. See coral reefs, marine life, and guided dive scenes.",
    url: "https://www.netraniscubadive.in/gallery",
    siteName: "Netrani Scuba Dive",
    images: [
      {
        url: "/images/murudeshwara/murudeshwar_scuba_diving.webp",
        width: 1200,
        height: 630,
        alt: "Scuba diver exploring vibrant coral reef formations at Netrani Island",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Netrani Island Scuba Diving Gallery | Underwater Dive Photos",
    description:
      "Explore underwater scuba diving photos from Netrani Island, Murudeshwar with Netrani Scuba Dive. Coral reefs, marine life & diver scenes.",
    images: ["/images/murudeshwara/murudeshwar_scuba_diving.webp"],
  },
};

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
