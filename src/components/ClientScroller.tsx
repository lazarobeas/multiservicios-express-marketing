"use client";

import Image from "next/image";

const clients = [
  { name: "TI Automotive", logo: "/ti-automotive-logo.png", scale: 1.3 },
  { name: "Penske", logo: "/penske-logo.png", scale: 1 },
  { name: "FedEx", logo: "/fedex-logo.png", scale: 1.1 },
  { name: "TNI", logo: "/tni-logo.webp", scale: 1 },
  { name: "XPD Global", logo: "/xpd_logo.png", scale: 1.1 },
  { name: "CH Robinson", logo: "/CH-robinson-logo-square.png", scale: 1.6 },
  { name: "Ryder Logistics", logo: "/ryder-logo.svg", scale: 1 },
];

export default function ClientScroller() {
  return (
    <section className="bg-white py-12 overflow-hidden border-y border-gray-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-8 text-center text-sm font-semibold uppercase tracking-wider text-muted">
          Hemos trabajado con
        </p>
      </div>
      <div className="relative">
        <div className="flex animate-scroll">
          {[...clients, ...clients, ...clients, ...clients].map((client, i) => (
            <div
              key={`${client.name}-${i}`}
              className="flex flex-shrink-0 items-center justify-center px-10 sm:px-14"
            >
              <div className="relative flex h-20 w-44 items-center justify-center">
                <Image
                  src={client.logo}
                  alt={`${client.name} logo`}
                  fill
                  sizes="176px"
                  style={{ transform: `scale(${client.scale})` }}
                  className="object-contain grayscale opacity-60 transition-all duration-300 hover:grayscale-0 hover:opacity-100"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
