import type { NextConfig } from "next";
import { getMergeRedirects } from "./src/data/merge-redirects";

const nextConfig: NextConfig = {
  compress: true,
  skipTrailingSlashRedirect: true,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      ...getMergeRedirects(),
      {
        source: "/scuba-diving",
        destination: "https://www.murudeshwarscubadive.in/",
        permanent: true,
      },
      {
        source: "/netrani-island-scuba-diving",
        destination: "https://www.murudeshwarscubadive.in/netrani-scuba-diving",
        permanent: true,
      },
      {
        source: "/beginner-scuba-diving",
        destination: "https://www.murudeshwarscubadive.in/netrani-scuba-diving",
        permanent: true,
      },
      {
        source: "/scuba-diving-packages",
        destination: "https://www.murudeshwarscubadive.in/netrani-scuba-diving",
        permanent: true,
      },
      {
        source: "/about-us",
        destination: "https://www.murudeshwarscubadive.in/team",
        permanent: true,
      },
      {
        source: "/blog/murudeshwar-trip-from-bangalore",
        destination: "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-from-bangalore",
        permanent: true,
      },
      {
        source: "/blog/bangalore-to-murudeshwar-by-cab",
        destination: "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-from-bangalore",
        permanent: true,
      },
      {
        source: "/murudeshwar-railway-station-to-temple-taxi",
        destination: "https://www.murudeshwarscubadive.in/blog/murudeshwar-railway-station-to-temple-transit-guide",
        permanent: true,
      },
      {
        source: "/blog/scuba-diving-murudeshwar-non-swimmers",
        destination: "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-first-timer-guide",
        permanent: true,
      },
      {
        source: "/blog/murudeshwar-scuba-diving-guide",
        destination: "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide",
        permanent: true,
      },
      {
        source: "/blog/murudeshwar-scuba-dive-guide",
        destination: "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide",
        permanent: true,
      },
      {
        source: "/blog/scuba-diving-murudeshwar-guide",
        destination: "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide",
        permanent: true,
      },
      {
        source: "/blog/scuba-diving-in-murudeshwar-guide",
        destination: "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide",
        permanent: true,
      },
      {
        source: "/blog/scuba-murudeshwar-guide",
        destination: "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide",
        permanent: true,
      },
      {
        source: "/blog/deep-blue-karnataka",
        destination: "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide",
        permanent: true,
      },
      {
        source: "/blog/netrani-scuba-diving-complete-guide",
        destination: "https://www.murudeshwarscubadive.in/blog/best-scuba-diving-netrani-island",
        permanent: true,
      },
      {
        source: "/blog/netrani-scuba-dive-experience-guide",
        destination: "https://www.murudeshwarscubadive.in/blog/best-scuba-diving-netrani-island",
        permanent: true,
      },
      {
        source: "/blog/netrani-island-guide",
        destination: "https://www.murudeshwarscubadive.in/blog/best-scuba-diving-netrani-island",
        permanent: true,
      },
      {
        source: "/blog/scuba-diving-booking-murudeshwar",
        destination: "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide",
        permanent: true,
      },
      {
        source: "/blog/netrani-island-scuba-diving-booking-guide",
        destination: "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide",
        permanent: true,
      },
      {
        source: "/blog/netrani-island-scuba-diving-booking-how-to-book",
        destination: "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide",
        permanent: true,
      },
      {
        source: "/blog/netrani-island-scuba-diving-booking-complete-guide",
        destination: "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide",
        permanent: true,
      },
      {
        source: "/blog/best-scuba-dive-in-murudeshwar-netrani-island",
        destination: "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-packages",
        permanent: true,
      },
      {
        source: "/blog/best-scuba-dive-in-netrani-island-explorer-guide",
        destination: "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-packages",
        permanent: true,
      },
      {
        source: "/blog/how-to-choose-the-best-scuba-diving-in-murudeshwar",
        destination: "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-packages",
        permanent: true,
      },
      {
        source: "/blog/best-scuba-diving-netrani-island",
        destination: "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-packages",
        permanent: true,
      },
      {
        source: "/blog/best-scuba-dive-in-murudeshwar",
        destination: "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-packages",
        permanent: true,
      },
      {
        source: "/blog/netrani-scuba-diving-timings-schedule-guide",
        destination: "https://www.murudeshwarscubadive.in/blog/scuba-diving-timings",
        permanent: true,
      },
      {
        source: "/blog/best-time-scuba-diving-netrani-island",
        destination: "https://www.murudeshwarscubadive.in/blog/best-time-scuba-diving-murudeshwar",
        permanent: true,
      },
      {
        source: "/blog/murudeshwar-scuba-dive-packages-guide",
        destination: "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-packages",
        permanent: true,
      },
      {
        source: "/blog/murudeshwar-scuba-diving-packages-prices",
        destination: "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-packages",
        permanent: true,
      },
      {
        source: "/blog/scuba-diving-packages-murudeshwar",
        destination: "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-packages",
        permanent: true,
      },
      {
        source: "/blog/beginner-scuba-diving-guide",
        destination: "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-first-timer-guide",
        permanent: true,
      },
      {
        source: "/blog/netrani-scuba-dive-first-time-guide",
        destination: "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-first-timer-guide",
        permanent: true,
      },
      {
        source: "/blog/murudeshwar-scuba-dive-for-beginners",
        destination: "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-first-timer-guide",
        permanent: true,
      },
      {
        source: "/blog/murudeshwar-scuba-dive-price-guide",
        destination: "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-price-cost",
        permanent: true,
      },
      {
        source: "/blog/affordable-murudeshwar-scuba-dive",
        destination: "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-price-cost",
        permanent: true,
      },
      {
        source: "/blog/murudeshwar-scuba-diving-photos-videos",
        destination: "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-diving-photos-videos",
        permanent: true,
      },
      {
        source: "/blog/murudeshwar-to-netrani-island",
        destination: "https://www.murudeshwarscubadive.in/blog/netrani-island-guide",
        permanent: true,
      },
      {
        source: "/blog/water-sports-murudeshwar",
        destination: "https://www.murudeshwarscubadive.in/blog/ultimate-murudeshwar-itinerary-guide",
        permanent: true,
      },
      {
        source: "/blog/water-sports-murudeshwar-beach-activities",
        destination: "https://www.murudeshwarscubadive.in/blog/ultimate-murudeshwar-itinerary-guide",
        permanent: true,
      },
      {
        source: "/blog/gandhada-gudi-netrani-scuba-diving-puneeth-rajkumar",
        destination: "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide",
        permanent: true,
      },
      {
        source: "/blog/scuba-diving-near-gokarna",
        destination: "https://www.murudeshwarscubadive.in/blog/gokarna-to-murudeshwar-travel-guide",
        permanent: true,
      },
      {
        source: "/blog/scuba-spirit-murudeshwar",
        destination: "https://www.murudeshwarscubadive.in/blog/best-scuba-diving-netrani-island",
        permanent: true,
      },
      {
        source: "/blog/murudeshwar-scuba-diving-operator",
        destination: "https://www.murudeshwarscubadive.in/blog/murudeshwar-scuba-dive-guide",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "netraniscubadive.in",
          },
        ],
        destination: "https://www.netraniscubadive.in/:path*",
        permanent: true,
      },
      {
        source: "/:path+/",
        destination: "/:path+",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
