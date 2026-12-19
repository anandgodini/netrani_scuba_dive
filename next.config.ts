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
        source: "/scuba-diving",
        destination: "/",
        permanent: true,
      },
      {
        source: "/netrani-island-scuba-diving",
        destination: "/netrani-scuba-diving",
        permanent: true,
      },
      {
        source: "/beginner-scuba-diving",
        destination: "/intro-scuba-diving",
        permanent: true,
      },
      {
        source: "/scuba-diving-packages",
        destination: "/netrani-scuba-diving",
        permanent: true,
      },
      {
        source: "/about-us",
        destination: "/team",
        permanent: true,
      },
      {
        source: "/blog/murudeshwar-trip-from-bangalore",
        destination: "/blog/bangalore-to-murudeshwar-travel-guide",
        permanent: true,
      },
      {
        source: "/blog/bangalore-to-murudeshwar-by-cab",
        destination: "/blog/bangalore-to-murudeshwar-travel-guide",
        permanent: true,
      },
      {
        source: "/murudeshwar-railway-station-to-temple-taxi",
        destination: "/blog/murudeshwar-railway-station-to-temple-transit-guide",
        permanent: true,
      },
      {
        source: "/blog/scuba-diving-murudeshwar-non-swimmers",
        destination: "/blog/can-non-swimmers-do-scuba-diving-in-murudeshwar",
        permanent: true,
      },
      {
        source: "/blog/murudeshwar-scuba-diving-guide",
        destination: "/blog/murudeshwar-scuba-diving-complete-guide-netrani-island",
        permanent: true,
      },
      {
        source: "/blog/murudeshwar-scuba-dive-guide",
        destination: "/blog/murudeshwar-scuba-diving-complete-guide-netrani-island",
        permanent: true,
      },
      {
        source: "/blog/scuba-diving-murudeshwar-guide",
        destination: "/blog/murudeshwar-scuba-diving-complete-guide-netrani-island",
        permanent: true,
      },
      {
        source: "/blog/scuba-diving-in-murudeshwar-guide",
        destination: "/blog/murudeshwar-scuba-diving-complete-guide-netrani-island",
        permanent: true,
      },
      {
        source: "/blog/scuba-murudeshwar-guide",
        destination: "/blog/murudeshwar-scuba-diving-complete-guide-netrani-island",
        permanent: true,
      },
      {
        source: "/blog/deep-blue-karnataka",
        destination: "/blog/murudeshwar-scuba-diving-complete-guide-netrani-island",
        permanent: true,
      },
      {
        source: "/blog/netrani-scuba-diving-complete-guide",
        destination: "/blog/netrani-island-scuba-diving",
        permanent: true,
      },
      {
        source: "/blog/netrani-scuba-dive-experience-guide",
        destination: "/blog/netrani-island-scuba-diving",
        permanent: true,
      },
      {
        source: "/blog/netrani-island-guide",
        destination: "/blog/netrani-island-scuba-diving",
        permanent: true,
      },
      {
        source: "/blog/scuba-diving-booking-murudeshwar",
        destination: "/blog/murudeshwar-scuba-dive-booking-guide",
        permanent: true,
      },
      {
        source: "/blog/netrani-island-scuba-diving-booking-guide",
        destination: "/blog/murudeshwar-scuba-dive-booking-guide",
        permanent: true,
      },
      {
        source: "/blog/netrani-island-scuba-diving-booking-how-to-book",
        destination: "/blog/murudeshwar-scuba-dive-booking-guide",
        permanent: true,
      },
      {
        source: "/blog/netrani-island-scuba-diving-booking-complete-guide",
        destination: "/blog/murudeshwar-scuba-dive-booking-guide",
        permanent: true,
      },
      {
        source: "/blog/best-scuba-dive-in-murudeshwar-netrani-island",
        destination: "/blog/best-scuba-diving-in-murudeshwara",
        permanent: true,
      },
      {
        source: "/blog/best-scuba-dive-in-netrani-island-explorer-guide",
        destination: "/blog/best-scuba-diving-in-murudeshwara",
        permanent: true,
      },
      {
        source: "/blog/how-to-choose-the-best-scuba-diving-in-murudeshwar",
        destination: "/blog/best-scuba-diving-in-murudeshwara",
        permanent: true,
      },
      {
        source: "/blog/best-scuba-diving-netrani-island",
        destination: "/blog/best-scuba-diving-in-murudeshwara",
        permanent: true,
      },
      {
        source: "/blog/best-scuba-dive-in-murudeshwar",
        destination: "/blog/best-scuba-diving-in-murudeshwara",
        permanent: true,
      },
      {
        source: "/blog/netrani-scuba-diving-timings-schedule-guide",
        destination: "/blog/scuba-diving-timings",
        permanent: true,
      },
      {
        source: "/blog/best-time-scuba-diving-netrani-island",
        destination: "/blog/best-time-scuba-diving-murudeshwar",
        permanent: true,
      },
      {
        source: "/blog/murudeshwar-scuba-dive-packages-guide",
        destination: "/blog/murudeshwar-scuba-diving-packages",
        permanent: true,
      },
      {
        source: "/blog/murudeshwar-scuba-diving-packages-prices",
        destination: "/blog/murudeshwar-scuba-diving-packages",
        permanent: true,
      },
      {
        source: "/blog/scuba-diving-packages-murudeshwar",
        destination: "/blog/murudeshwar-scuba-diving-packages",
        permanent: true,
      },
      {
        source: "/blog/beginner-scuba-diving-guide",
        destination: "/blog/murudeshwar-scuba-diving-first-timer-guide",
        permanent: true,
      },
      {
        source: "/blog/netrani-scuba-dive-first-time-guide",
        destination: "/blog/murudeshwar-scuba-diving-first-timer-guide",
        permanent: true,
      },
      {
        source: "/blog/murudeshwar-scuba-dive-for-beginners",
        destination: "/blog/murudeshwar-scuba-diving-first-timer-guide",
        permanent: true,
      },
      {
        source: "/blog/murudeshwar-scuba-dive-price-guide",
        destination: "/blog/murudeshwar-scuba-diving-price-cost",
        permanent: true,
      },
      {
        source: "/blog/affordable-murudeshwar-scuba-dive",
        destination: "/blog/murudeshwar-scuba-diving-price-cost",
        permanent: true,
      },
      {
        source: "/blog/murudeshwar-scuba-diving-photos-videos",
        destination: "/blog/netrani-island-scuba-diving-photos-and-videos",
        permanent: true,
      },
      {
        source: "/blog/murudeshwar-to-netrani-island",
        destination: "/blog/murudeshwar-to-netrani-island-distance-boat-journey",
        permanent: true,
      },
      {
        source: "/blog/water-sports-murudeshwar",
        destination: "/blog/murudeshwar-water-sports-guide",
        permanent: true,
      },
      {
        source: "/blog/water-sports-murudeshwar-beach-activities",
        destination: "/blog/murudeshwar-water-sports-guide",
        permanent: true,
      },
      {
        source: "/blog/gandhada-gudi-netrani-scuba-diving-puneeth-rajkumar",
        destination: "/blog/scuba-dive-in-murdeshwar",
        permanent: true,
      },
      {
        source: "/blog/scuba-diving-near-gokarna",
        destination: "/blog/gokarna-to-murudeshwar-travel-guide",
        permanent: true,
      },
      {
        source: "/blog/scuba-spirit-murudeshwar",
        destination: "/blog/netrani-island-scuba-diving",
        permanent: true,
      },
      {
        source: "/blog/murudeshwar-scuba-diving-operator",
        destination: "/blog/murudeshwar-scuba-diving-complete-guide-netrani-island",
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
