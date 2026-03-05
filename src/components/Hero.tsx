import Image from "next/image";
import Link from "next/link";

interface HeroProps {
  imageSrc: string;
  imageAlt: string;
  title: string;
  subtitle?: string;
  compact?: boolean;
  gradient?: boolean;
  ctas?: { label: string; href: string; variant: "primary" | "outline" }[];
}

export default function Hero({
  imageSrc,
  imageAlt,
  title,
  subtitle,
  compact = false,
  gradient = false,
  ctas,
}: HeroProps) {
  if (gradient) {
    return (
      <section
        className={`relative flex items-center justify-center bg-gradient-to-r from-primary to-accent ${
          compact ? "pt-32 pb-16" : "pt-40 pb-24"
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mx-auto mt-4 max-w-2xl text-lg text-blue-100">
              {subtitle}
            </p>
          )}
        </div>
      </section>
    );
  }

  return (
    <section
      className={`relative flex items-center justify-center overflow-hidden ${
        compact ? "min-h-[40vh]" : "min-h-[85vh]"
      }`}
    >
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        className="object-cover"
        priority
      />
      <div className="absolute inset-0 bg-primary/70" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 py-32 text-center sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mx-auto mt-6 max-w-2xl text-lg text-blue-100 md:text-xl">
            {subtitle}
          </p>
        )}
        {ctas && ctas.length > 0 && (
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            {ctas.map((cta) => (
              <Link
                key={cta.href}
                href={cta.href}
                className={`rounded-lg px-8 py-3.5 text-base font-semibold transition-colors ${
                  cta.variant === "primary"
                    ? "bg-accent text-white hover:bg-accent-hover"
                    : "border-2 border-white text-white hover:bg-white hover:text-primary"
                }`}
              >
                {cta.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
