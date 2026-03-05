"use client";

const clients = [
  "TI Automotive",
  "Penske",
  "FedEx",
  "TNI",
];

export default function ClientScroller() {
  return (
    <section className="bg-white py-10 overflow-hidden border-y border-gray-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="mb-6 text-center text-sm font-semibold uppercase tracking-wider text-muted">
          Hemos trabajado con
        </p>
      </div>
      <div className="relative">
        <div className="flex animate-scroll">
          {/* Duplicate the list for seamless loop */}
          {[...clients, ...clients, ...clients, ...clients].map((client, i) => (
            <div
              key={`${client}-${i}`}
              className="flex flex-shrink-0 items-center justify-center px-12"
            >
              <span className="whitespace-nowrap text-2xl font-bold text-gray-300 transition-colors hover:text-primary">
                {client}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
