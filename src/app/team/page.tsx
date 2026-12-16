import type { Metadata } from "next";
import Link from "next/link";
import {
  InflatableRibbon,
  DiverMaskSticker,
  TankSticker,
} from "@/components/SlushElements";

export const metadata: Metadata = {
  title: "Our Team: Dive Guides & Boat Captains | Netrani Scuba",
  description:
    "Meet the experienced scuba dive guides, instructors, and boat captains at Netrani Scuba Dive.",
  keywords: [
    "Netrani Scuba Dive team",
    "scuba instructors murudeshwar",
    "scuba diving team murudeshwara",
    "dive guides netrani island",
    "murudeshwar scuba guides",
    "safe scuba diving in murudeshwar",
  ],
  alternates: {
    canonical: "https://www.netraniscubadive.in/team",
  },
  openGraph: {
    title: "Our Team: Dive Guides & Boat Captains | Netrani Scuba",
    description:
      "Meet the experienced scuba dive guides, instructors, and boat captains at Netrani Scuba Dive.",
    url: "https://www.netraniscubadive.in/team",
    siteName: "Netrani Scuba Dive",
    images: [
      {
        url: "/images/gallery/gallery-1.webp",
        width: 1200,
        height: 630,
        alt: "Scuba Dive Guides and Boat Crew at Netrani Scuba Dive",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Scuba Dive Guides & Boat Crew | Netrani Scuba Dive",
    description:
      "Meet the experienced scuba dive guides, instructors, and boat captains at Netrani Scuba Dive.",
    images: ["/images/gallery/gallery-1.webp"],
  },
};

export default function Team() {
  const highlights = [
    {
      badge: "Murudeshwar Desk",
      title: "Harbor & Slot Coordination",
      desc: "Contact our Murudeshwar dive desk before travel to check daily boat departures, confirm your Temple Main Road reporting point, and get current sea-condition updates.",
      href: "/contact",
      cta: "Contact Booking Desk →",
    },
    {
      badge: "Pre-Dive Protocol",
      title: "Briefing & Safety Verification",
      desc: "Before your dive, confirm guide assignments, age and medical eligibility rules (ages 10–59), scuba equipment briefings, and weather rescheduling policies directly.",
      href: "/scuba-diving-murudeshwar",
      cta: "Review Booking Checklist →",
    },
  ];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      "@id": "https://www.netraniscubadive.in/team/#aboutpage",
      "url": "https://www.netraniscubadive.in/team",
      "name": "Dive Desk & Team Overview | Netrani Scuba Dive",
      "description": "Coordination desk, pre-dive safety briefing, and local Murudeshwar support overview for Netrani Scuba Dive.",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.netraniscubadive.in",
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Meet the Team",
          "item": "https://www.netraniscubadive.in/team",
        },
      ],
    },
  ];

  return (
    <main className="min-h-screen bg-[#ffffff] text-black font-sans overflow-x-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      {/* Team Header — Full-bleed Sea Blue (#bfe5ff) Canvas with 3D Ribbon & Stickers */}
      <section className="bg-[#bfe5ff] pt-36 md:pt-44 pb-20 md:pb-24 px-6 border-b border-black text-center relative overflow-hidden">
        {/* Signature 3D Ribbon Motif */}
        <InflatableRibbon variant="wave" className="-top-12 -left-20 w-[500px] h-[320px] opacity-90 hidden sm:block pointer-events-none animate-ribbon-wave" />

        {/* Floating Playful Stickers */}
        <div className="absolute top-28 right-8 md:right-24 z-10 hidden sm:block animate-float-slow">
          <DiverMaskSticker className="w-16 h-16 md:w-20 md:h-20" />
        </div>
        <div className="absolute bottom-10 right-16 md:right-32 z-10 hidden sm:block animate-float-reverse">
          <TankSticker className="w-14 h-14 md:w-16 md:h-16" />
        </div>

        <div className="max-w-4xl mx-auto space-y-8 relative z-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-black text-black font-bold text-xs uppercase tracking-[0.032em] shadow-[3px_3px_0px_#000000]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#55db9c] border border-black animate-pulse"></span>
            <span>Professional Maritime Crew</span>
          </div>
          <h1 className="font-lateral text-5xl sm:text-7xl md:text-8xl lg:text-[96px] font-extrabold text-black uppercase tracking-tight leading-[0.80]">
            Meet the Team <br />
            <span className="bg-[#ffd731] px-4 py-1.5 border border-black inline-block mt-3 shadow-[4px_4px_0px_#000000]">
              at Netrani Scuba Dive.
            </span>
          </h1>
          <p className="text-black text-base md:text-xl max-w-2xl mx-auto font-medium leading-relaxed">
            The certified dive instructors, licensed divemasters, and experienced maritime crew dedicated to making every dive at Netrani Island safe, comfortable, and memorable.
          </p>
        </div>
      </section>

      {/* Factual Desk & Coordination Cards — Paper White (#ffffff) Section */}
      <section className="py-20 md:py-28 px-6 relative z-10 max-w-5xl mx-auto">
        <div className="grid gap-8 md:grid-cols-2">
          {highlights.map((item, idx) => {
            return (
              <div
                key={idx}
                className="bg-white border border-black rounded-[28px] p-7 md:p-8 flex flex-col justify-between transition-all duration-300 hover:bg-[#d8efff] shadow-[4px_4px_0px_#000000] hover:shadow-[6px_6px_0px_#000000] hover:-translate-y-1"
              >
                <div className="space-y-4">
                  <span className="inline-block text-xs font-bold uppercase tracking-[0.032em] px-3.5 py-1 bg-[#e9ccff] text-black border border-black rounded-full">
                    {item.badge}
                  </span>
                  <h2 className="text-2xl font-bold text-black tracking-tight">{item.title}</h2>
                  <p className="text-neutral-800 text-sm leading-relaxed font-medium">
                    {item.desc}
                  </p>
                </div>
                <div className="pt-6 mt-6 border-t border-black/15">
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.032em] text-black hover:underline"
                  >
                    {item.cta}
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 bg-[#ffd731]/25 border border-black rounded-[24px] p-6 md:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-sm font-extrabold uppercase tracking-[0.032em] text-black">
              Direct Murudeshwar Dive Desk
            </h3>
            <p className="text-xs text-black/80 font-medium">
              Temple Main Road, Murudeshwar Beach • +91 74063 29777 • Individual crew profiles will return once verified portraits and records are published.
            </p>
          </div>
          <a
            href="tel:+917406329777"
            className="slush-btn-black text-xs px-6 py-3 shrink-0"
          >
            Call Dive Desk →
          </a>
        </div>
      </section>
    </main>
  );
}
