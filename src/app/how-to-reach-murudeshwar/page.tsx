import type { Metadata } from "next";
import Link from "next/link";
import {
  InflatableRibbon,
  IslandPinSticker,
  DiverMaskSticker,
} from "@/components/SlushElements";

export const metadata: Metadata = {
  title: "How to Reach Murudeshwar: Train, Road, Airport & Netrani Guide",
  description:
    "Plan how to reach Murudeshwar by train (MRDW), NH 66 road or bus, and nearest airport (IXE, GOI, GOX), plus local transit and boat trips to Netrani Island.",
  keywords: [
    "how to reach murudeshwar",
    "how to reach murudeshwara",
    "how to reach netrani island",
    "murudeshwar travel guide",
    "murudeshwar by train",
    "murudeshwar by road",
    "nearest airport to murudeshwar",
    "Netrani Scuba Dive directions",
  ],
  alternates: {
    canonical: "https://www.netraniscubadive.in/how-to-reach-murudeshwar",
  },
  openGraph: {
    title: "How to Reach Murudeshwar: Train, Road, Airport & Netrani Guide",
    description:
      "Plan how to reach Murudeshwar by train (MRDW), NH 66 road or bus, and nearest airport (IXE, GOI, GOX), plus local transit and boat trips to Netrani Island.",
    url: "https://www.netraniscubadive.in/how-to-reach-murudeshwar",
    siteName: "Netrani Scuba Dive",
    images: [
      {
        url: "/hero.jpg",
        width: 1200,
        height: 630,
        alt: "Directions and travel guide for Murudeshwar and Netrani Island",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "How to Reach Murudeshwar: Train, Road, Airport & Netrani Guide",
    description:
      "Plan how to reach Murudeshwar by train (MRDW), NH 66 road or bus, and nearest airport (IXE, GOI, GOX), plus local transit and boat trips to Netrani Island.",
    images: ["/hero.jpg"],
  },
};

export default function HowToReach() {
  const majorCities = [
    {
      city: "Bengaluru",
      mode: "Overnight Train, Sleeper Bus or Highway Drive",
      summary: (
        <>
          Travellers from Bengaluru usually choose overnight trains toward the coast, highway sleeper buses, or a full-day road drive via Karnataka&apos;s inland highways and Western Ghats connectors. Because highway traffic and seasonal conditions can shift arrival times, review route comparisons in our{" "}
          <Link
            href="/blog/bangalore-to-murudeshwar-travel-guide"
            className="underline font-bold text-black hover:text-[#fb4903] transition-colors"
          >
            Bangalore to Murudeshwar travel guide
          </Link>{" "}
          before choosing between road and rail.
        </>
      ),
    },
    {
      city: "Goa",
      mode: "Konkan Railway North-South Line or NH 66 Road",
      summary:
        "Located north of Murudeshwar along the Arabian Sea corridor, Goa connects smoothly via Konkan Railway trains and coastal NH 66 drives. Travellers coming from North or South Goa should verify live train stops at Murudeshwar Railway Station (MRDW) or allow flexible highway time through Karwar and coastal towns.",
    },
    {
      city: "Mangaluru",
      mode: "Coastal NH 66 Bus, Car or Regional Rail",
      summary:
        "South of Murudeshwar, Mangaluru serves as both a practical rail interchange and an air gateway. Coastal highway buses, private taxis, and northbound Konkan Railway services link Mangaluru with Murudeshwar via Udupi and Kundapura, subject to daily carrier schedules and traffic conditions.",
    },
    {
      city: "Gokarna",
      mode: "Short Coastal Hop via NH 66 or Rail",
      summary: (
        <>
          Many coastal travellers combine Gokarna and Murudeshwar on the same trip. Both towns sit along NH 66 and the Konkan Railway line, making same-region transfers convenient by train, local bus, or cab. Explore route options and highway pointers in our{" "}
          <Link
            href="/blog/gokarna-to-murudeshwar-travel-guide"
            className="underline font-bold text-black hover:text-[#fb4903] transition-colors"
          >
            Gokarna to Murudeshwar travel guide
          </Link>
          .
        </>
      ),
    },
  ];

  const faqs = [
    {
      q: "What is the nearest railway station to Murudeshwar?",
      a: "Murudeshwar Railway Station (station code: MRDW) is the local railway station serving the town on the Konkan Railway line. From MRDW, travellers take local road transport such as an auto-rickshaw or cab to reach the beach and Temple Main Road area.",
    },
    {
      q: "Which airport can I use to reach Murudeshwar?",
      a: "Travellers commonly fly into Mangaluru International Airport (IXE) to the south, or Goa Dabolim Airport (GOI) and Manohar International Airport (GOX) to the north. Because Murudeshwar does not have an airport, you will need to complete the final stretch by road or by connecting rail service.",
    },
    {
      q: "Can I reach Murudeshwar by bus?",
      a: "Yes. Murudeshwar sits along National Highway 66 (NH 66), and intercity as well as regional buses drop passengers near Murudeshwar Highway Cross. From the highway stop, local transport connects you inward to the beachfront and temple road. Always verify active bus routes, drop points, and schedules directly with the carrier before travelling.",
    },
    {
      q: "How do I travel from Murudeshwar to Netrani Island?",
      a: "Netrani Island lies offshore in the Arabian Sea and has no road bridge, so the onward journey from Murudeshwar is by boat. If you are planning scuba diving, coordinate your trip in advance with your dive operator and confirm the reporting point, departure time, slot availability, and daily sea conditions before travelling.",
    },
    {
      q: "Should I arrive in Murudeshwar before my scuba diving day?",
      a: "Arriving the previous evening or leaving a comfortable morning time buffer is strongly recommended. Train delays, highway congestion, and early check-in windows make tight same-morning long-distance arrivals risky. Coordinate your exact reporting time directly with the dive desk once your slot is confirmed.",
    },
    {
      q: "How long should I wait before flying after scuba diving?",
      a: "Following Divers Alert Network (DAN) minimum guidelines, divers should wait at least 12 hours after a single no-decompression dive and at least 18 hours after multiple dives in a single day or multiple consecutive days of diving. These intervals are minimum recommendations rather than guarantees, and allowing a longer surface interval before boarding a flight reduces risk further.",
    },
  ];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": "https://www.netraniscubadive.in/how-to-reach-murudeshwar/#webpage",
      url: "https://www.netraniscubadive.in/how-to-reach-murudeshwar",
      name: "How to Reach Murudeshwar: Train, Road, Airport & Netrani Guide",
      description:
        "Plan how to reach Murudeshwar by train (MRDW), NH 66 road or bus, and nearest airport (IXE, GOI, GOX), plus local transit and boat trips to Netrani Island.",
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.netraniscubadive.in",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "How to Reach Murudeshwar",
          item: "https://www.netraniscubadive.in/how-to-reach-murudeshwar",
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.a,
        },
      })),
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

      {/* Hero Section */}
      <section className="bg-[#bfe5ff] pt-36 md:pt-44 pb-20 md:pb-24 px-6 border-b border-black text-center relative overflow-hidden">
        <InflatableRibbon
          variant="wave"
          className="-top-12 -left-20 w-[500px] h-[320px] opacity-90 hidden sm:block pointer-events-none animate-ribbon-wave"
        />

        <div className="absolute top-28 right-8 md:right-24 z-10 hidden sm:block animate-float-slow">
          <IslandPinSticker className="w-16 h-16 md:w-20 md:h-20" />
        </div>
        <div className="absolute bottom-10 left-12 md:left-28 z-10 hidden sm:block animate-float-reverse">
          <DiverMaskSticker className="w-14 h-14 md:w-16 md:h-16" />
        </div>

        <div className="max-w-4xl mx-auto space-y-8 relative z-20">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white text-black font-bold text-xs uppercase tracking-[0.032em] border border-black shadow-[3px_3px_0px_#000000]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#55db9c] border border-black animate-pulse"></span>
            <span>Travel &amp; Route Logistics</span>
          </div>
          <h1 className="font-lateral text-4xl sm:text-6xl md:text-7xl font-extrabold text-black uppercase tracking-tight leading-[0.86]">
            How to Reach{" "}
            <span className="bg-[#ffd731] px-4 py-1.5 border border-black inline-block mt-2 shadow-[4px_4px_0px_#000000]">
              Murudeshwar &amp; Netrani Island
            </span>
          </h1>
          <p className="text-black text-base md:text-xl max-w-2xl mx-auto font-medium leading-relaxed">
            Practical arrival planning by rail (MRDW), NH 66 highway, and nearby airports (IXE, GOI, GOX), plus local last-mile connections and boat coordination for Netrani Island scuba trips.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="py-16 md:py-24 px-6 max-w-5xl mx-auto space-y-16">
        {/* 1. Introduction */}
        <section className="space-y-4">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#dceeff] text-black font-bold text-xs uppercase tracking-[0.032em] border border-black">
            Arrival Overview
          </span>
          <h2 className="font-lateral text-3xl sm:text-5xl font-extrabold text-black uppercase tracking-tight leading-[0.88]">
            Introduction: How to Reach Murudeshwar
          </h2>
          <p className="text-neutral-800 text-base md:text-lg leading-relaxed font-medium">
            Murudeshwar sits on the Arabian Sea coast in Uttara Kannada district, Karnataka, making it straightforward to reach by train along the Konkan Railway or by road and bus via National Highway 66 (NH 66). Air travellers arrive through coastal airports in Mangaluru or Goa before transferring overland or by rail.
          </p>
          <p className="text-neutral-800 text-base md:text-lg leading-relaxed font-medium">
            If your visit includes scuba diving at Netrani Island, getting into town smoothly is only the first leg. Because dive excursions depart by boat and depend on daily sea conditions and scheduled reporting windows, building practical arrival margins helps avoid unnecessary stress. For a broad overview of what to expect once you arrive, explore our{" "}
            <Link
              href="/blog/murudeshwar-scuba-diving-complete-guide-netrani-island"
              className="underline font-bold text-black hover:text-[#fb4903] transition-colors"
            >
              complete guide to Murudeshwar &amp; Netrani Island scuba diving
            </Link>
            .
          </p>
        </section>

        {/* 2, 3, 4: Primary Transport Modes */}
        <div className="grid gap-8">
          {/* 2. By Train */}
          <section className="bg-white border border-black rounded-[28px] p-8 md:p-10 space-y-4 shadow-[4px_4px_0px_#000000]">
            <div className="inline-block px-3.5 py-1 rounded-full bg-[#ffd731] text-black font-bold text-xs uppercase tracking-[0.032em] border border-black">
              Rail Access • MRDW
            </div>
            <h2 className="font-lateral text-2xl sm:text-4xl font-extrabold text-black uppercase tracking-tight leading-[0.88]">
              How to Reach Murudeshwar by Train
            </h2>
            <p className="text-neutral-800 text-sm md:text-base leading-relaxed font-medium">
              Murudeshwar Railway Station (station code: <strong>MRDW</strong>) lies directly on the Konkan Railway corridor, offering direct train links toward Bengaluru, Mangaluru, Madgaon (Goa), Karwar, and Mumbai depending on seasonal timetables. Train schedules on the Konkan route can vary between monsoon and non-monsoon periods, so always verify active stops and timings directly before booking tickets.
            </p>
            <p className="text-neutral-800 text-sm md:text-base leading-relaxed font-medium">
              Once your train arrives at MRDW, the beach and Temple Main Road lie inland a short local ride away rather than right outside the platform. Auto-rickshaws and taxis usually wait near the station exit for last-mile transfers. For station orientation, exit access, and transfer pointers, read our{" "}
              <Link
                href="/blog/murudeshwar-railway-station-to-temple-transit-guide"
                className="underline font-bold text-black hover:text-[#fb4903] transition-colors"
              >
                Murudeshwar Railway Station transit guide
              </Link>
              .
            </p>
          </section>

          {/* 3. By Road and Bus */}
          <section className="bg-white border border-black rounded-[28px] p-8 md:p-10 space-y-4 shadow-[4px_4px_0px_#000000]">
            <div className="inline-block px-3.5 py-1 rounded-full bg-[#55db9c] text-black font-bold text-xs uppercase tracking-[0.032em] border border-black">
              Highway Corridor • NH 66
            </div>
            <h2 className="font-lateral text-2xl sm:text-4xl font-extrabold text-black uppercase tracking-tight leading-[0.88]">
              How to Reach Murudeshwar by Road and Bus
            </h2>
            <p className="text-neutral-800 text-sm md:text-base leading-relaxed font-medium">
              Driving or taking an intercity bus brings you along <strong>National Highway 66 (NH 66)</strong>, Karnataka&apos;s primary coastal trunk highway. Self-drivers and private cabs can turn off the highway directly toward the temple complex and Murudeshwar Beach, where public parking is available near the temple road.
            </p>
            <p className="text-neutral-800 text-sm md:text-base leading-relaxed font-medium">
              If you travel by long-distance sleeper or express bus, check your exact drop-off point in advance: many highway buses stop at <strong>Murudeshwar Highway Cross</strong> on NH 66 rather than driving all the way down to the beachfront. From the highway junction, you will need a quick local auto-rickshaw or taxi ride inward to reach coastal stays or Temple Main Road. Check active routes, timings, and fares directly with your bus operator before departure.
            </p>
          </section>

          {/* 4. Nearest Airports */}
          <section className="bg-white border border-black rounded-[28px] p-8 md:p-10 space-y-4 shadow-[4px_4px_0px_#000000]">
            <div className="inline-block px-3.5 py-1 rounded-full bg-[#e9ccff] text-black font-bold text-xs uppercase tracking-[0.032em] border border-black">
              Air Connections • IXE / GOI / GOX
            </div>
            <h2 className="font-lateral text-2xl sm:text-4xl font-extrabold text-black uppercase tracking-tight leading-[0.88]">
              Nearest Airports to Murudeshwar
            </h2>
            <p className="text-neutral-800 text-sm md:text-base leading-relaxed font-medium">
              Murudeshwar does not have its own airport, so air travellers choose between coastal gateways to the south and north and arrange onward ground or rail travel:
            </p>
            <ul className="space-y-2.5 text-neutral-800 text-sm md:text-base font-medium list-disc pl-5">
              <li>
                <strong>Mangaluru International Airport (IXE):</strong> Located south of Murudeshwar along the NH 66 corridor, connected onward by private taxi, highway buses, or trains heading north from Mangaluru stations.
              </li>
              <li>
                <strong>Goa Dabolim Airport (GOI):</strong> Located north of Murudeshwar in South Goa, convenient for onward rail departures from nearby Madgaon Junction or highway road transfers south via NH 66.
              </li>
              <li>
                <strong>Manohar International Airport, Mopa (GOX):</strong> Situated in North Goa, requiring an overland transfer south across Goa to reach NH 66 or a connecting Konkan Railway station.
              </li>
            </ul>
            <p className="text-neutral-800 text-sm md:text-base leading-relaxed font-medium">
              Because actual highway transit times vary with traffic, roadworks, and flight arrival hours, confirm pre-arranged cab pickups or train connections ahead of time—and plan your return flight carefully around post-dive surface interval rules.
            </p>
          </section>
        </div>

        {/* 5. Reaching Murudeshwar from Major Cities */}
        <section className="space-y-6">
          <div className="space-y-2">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#ffd731] text-black font-bold text-xs uppercase tracking-[0.032em] border border-black">
              City Connections
            </span>
            <h2 className="font-lateral text-3xl sm:text-5xl font-extrabold text-black uppercase tracking-tight leading-[0.88]">
              Reaching Murudeshwar from Major Cities
            </h2>
            <p className="text-neutral-800 text-sm md:text-base leading-relaxed font-medium max-w-3xl">
              Most visitors travel from four regional hubs. Each summary below highlights the practical transport mix so you can pick the option that matches your schedule.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {majorCities.map((item) => (
              <div
                key={item.city}
                className="bg-[#d8efff]/50 border border-black rounded-[24px] p-7 space-y-2.5"
              >
                <span className="inline-block text-[11px] font-bold uppercase tracking-[0.032em] px-3 py-1 bg-white text-black rounded-full border border-black">
                  {item.mode}
                </span>
                <h3 className="text-xl font-bold text-black">{item.city}</h3>
                <p className="text-neutral-800 text-sm leading-relaxed font-medium">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Local Transport in Murudeshwar */}
        <section className="bg-[#bfe5ff]/45 border border-black rounded-[28px] p-8 md:p-10 space-y-6">
          <div className="space-y-2">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white text-black font-bold text-xs uppercase tracking-[0.032em] border border-black">
              Last-Mile Transit
            </span>
            <h2 className="font-lateral text-3xl sm:text-4xl font-extrabold text-black uppercase tracking-tight leading-[0.88]">
              Local Transport in Murudeshwar
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-white border border-black rounded-[20px] p-5 space-y-2">
              <h3 className="text-base font-bold text-black">
                Railway Station (MRDW) to Beach &amp; Temple
              </h3>
              <p className="text-xs md:text-sm text-neutral-800 leading-relaxed font-medium">
                MRDW sits away from the shoreline, so allow a short road transfer inward toward Temple Main Road and Murudeshwar Beach, especially if carrying overnight bags before check-in.
              </p>
            </div>
            <div className="bg-white border border-black rounded-[20px] p-5 space-y-2">
              <h3 className="text-base font-bold text-black">
                Highway Cross (NH 66) to Beach &amp; Temple
              </h3>
              <p className="text-xs md:text-sm text-neutral-800 leading-relaxed font-medium">
                Intercity buses typically drop passengers near the NH 66 Highway Cross junction. Walk or take a short inward transfer along the main approach road to reach hotels and the beach zone.
              </p>
            </div>
            <div className="bg-white border border-black rounded-[20px] p-5 space-y-2">
              <h3 className="text-base font-bold text-black">
                Auto-Rickshaws &amp; Local Taxis
              </h3>
              <p className="text-xs md:text-sm text-neutral-800 leading-relaxed font-medium">
                Auto-rickshaws and local taxis generally operate around the station exit, highway arch, and temple area. Confirm driver availability and exact local fares before boarding, particularly late at night or early morning.
              </p>
            </div>
          </div>
        </section>

        {/* 7. Continuing to Netrani Island */}
        <section className="bg-white border border-black rounded-[28px] p-8 md:p-10 space-y-4 shadow-[4px_4px_0px_#000000]">
          <span className="inline-block px-3.5 py-1 rounded-full bg-[#ffd731] text-black font-bold text-xs uppercase tracking-[0.032em] border border-black">
            Sea Crossing
          </span>
          <h2 className="font-lateral text-3xl sm:text-4xl font-extrabold text-black uppercase tracking-tight leading-[0.88]">
            How to Continue from Murudeshwar to Netrani Island
          </h2>
          <p className="text-neutral-800 text-sm md:text-base leading-relaxed font-medium">
            Reaching Murudeshwar by road or rail brings you to the mainland coastal town. <strong>Netrani Island</strong> is an offshore island in the Arabian Sea, so the final stretch cannot be completed by road and takes place by boat. Scuba diving and snorkelling trips are organized excursions that must be coordinated directly with the dive operator rather than treated as spontaneous walk-up transport.
          </p>
          <p className="text-neutral-800 text-sm md:text-base leading-relaxed font-medium">
            Before travelling into Murudeshwar specifically for a dive day, confirm your exact reporting location, boat departure timing, slot availability, and current sea conditions—boat operations always depend on weather and marine clearance. Read our{" "}
            <Link
              href="/blog/murudeshwar-to-netrani-island-distance-boat-journey"
              className="underline font-bold text-black hover:text-[#fb4903] transition-colors"
            >
              Murudeshwar to Netrani Island boat journey guide
            </Link>
            , review what to expect offshore in our{" "}
            <Link
              href="/blog/netrani-island-scuba-diving"
              className="underline font-bold text-black hover:text-[#fb4903] transition-colors"
            >
              Netrani Island scuba diving guide
            </Link>
            , or compare inclusions on our{" "}
            <Link
              href="/netrani-scuba-diving"
              className="underline font-bold text-black hover:text-[#fb4903] transition-colors"
            >
              Netrani scuba diving excursion page
            </Link>
            .
          </p>
        </section>

        {/* 8. Scuba Diving Arrival Planning & Reporting Desk */}
        <section className="space-y-8">
          <div className="bg-[#e9ccff]/45 border border-black rounded-[28px] p-8 md:p-10 space-y-4">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white text-black font-bold text-xs uppercase tracking-[0.032em] border border-black">
              Schedule &amp; Safety Buffer
            </span>
            <h2 className="font-lateral text-3xl sm:text-4xl font-extrabold text-black uppercase tracking-tight leading-[0.88]">
              Scuba Diving Arrival Planning
            </h2>
            <p className="text-neutral-800 text-sm md:text-base leading-relaxed font-medium">
              Always coordinate your train, bus, or road arrival with your confirmed dive slot rather than assuming a fixed departure hour. Because boat reporting windows run in the morning and actual departures remain subject to operator scheduling and Arabian Sea conditions, keeping a generous buffer—ideally arriving in Murudeshwar the evening prior—protects your dive day if overnight trains or highway buses run late. Review general slot stages on our{" "}
              <Link
                href="/blog/scuba-diving-timings"
                className="underline font-bold text-black hover:text-[#fb4903] transition-colors"
              >
                Murudeshwar scuba diving timings guide
              </Link>{" "}
              and confirm your reporting instructions directly with our team before travel.
            </p>
            <p className="text-neutral-800 text-sm md:text-base leading-relaxed font-medium">
              If you plan to fly out from Mangaluru (IXE) or Goa (GOI / GOX) after diving, follow <strong>Divers Alert Network (DAN)</strong> minimum post-dive flying guidelines: wait at least <strong>12 hours</strong> after a single no-decompression dive, and at least <strong>18 hours</strong> after multiple dives in a single day or multiple consecutive days of diving. Keep in mind that these figures are minimum recommendations, not guarantees—allowing an even longer surface interval further reduces decompression risk.
            </p>
          </div>

          {/* Preserved Verified Reporting Location Card */}
          <div className="bg-white border border-black rounded-[32px] p-8 md:p-12 space-y-6 relative overflow-hidden shadow-[6px_6px_0px_#000000]">
            <div className="space-y-2">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#e9ccff] text-black font-bold text-xs uppercase tracking-[0.032em] border border-black">
                Reporting Desk
              </span>
              <h3 className="font-lateral text-2xl md:text-4xl font-extrabold text-black uppercase tracking-tight leading-[0.86]">
                Netrani Scuba Dive Reporting Location
              </h3>
            </div>
            <p className="text-neutral-800 leading-relaxed text-sm md:text-base font-medium">
              Upon booking confirmation, report directly to our dive desk on Temple Main Road near Murudeshwar Beach. Public vehicle parking for four-wheelers, tempo travelers, and two-wheelers is available nearby in the main temple parking area within walking distance of our facility. Need directions or updated reporting details before setting off? Reach out through our{" "}
              <Link
                href="/contact"
                className="underline font-bold text-black hover:text-[#fb4903] transition-colors"
              >
                Netrani Scuba Dive contact page
              </Link>
              .
            </p>
            <div className="bg-[#d8efff] border border-black rounded-[24px] p-6 sm:p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
              <div className="space-y-1">
                <h4 className="text-lg md:text-xl font-bold text-black">
                  Netrani Scuba Dive Desk
                </h4>
                <p className="text-sm text-neutral-800 font-medium">
                  Temple Main Road, Murudeshwar Beach, Karnataka 581350
                </p>
              </div>
              <a
                href="https://www.google.com/maps?q=14.0946,74.4838"
                target="_blank"
                rel="noopener noreferrer"
                className="slush-btn-black text-xs md:text-sm px-7 py-3.5 inline-flex items-center gap-2 whitespace-nowrap"
              >
                <span>Open Google Maps</span>
                <span className="w-2 h-2 rounded-full bg-[#55db9c]"></span>
              </a>
            </div>
          </div>
        </section>

        {/* 9. Frequently Asked Questions */}
        <section className="space-y-6">
          <div className="space-y-2">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#55db9c] text-black font-bold text-xs uppercase tracking-[0.032em] border border-black">
              Travel Q&amp;A
            </span>
            <h2 className="font-lateral text-3xl sm:text-5xl font-extrabold text-black uppercase tracking-tight leading-[0.88]">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <details
                key={idx}
                open={idx === 0}
                className="group bg-white border border-black rounded-[24px] overflow-hidden shadow-[3px_3px_0px_#000000]"
              >
                <summary className="flex justify-between items-center p-6 cursor-pointer list-none font-bold text-base md:text-lg text-black select-none gap-4">
                  <span>{faq.q}</span>
                  <span className="text-xl font-bold shrink-0">+</span>
                </summary>
                <div className="px-6 pb-6 text-sm md:text-base text-neutral-800 font-medium leading-relaxed border-t border-black/15 pt-4">
                  {faq.a}
                </div>
              </details>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
