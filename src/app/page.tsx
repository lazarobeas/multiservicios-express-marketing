import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import ClientScroller from "@/components/ClientScroller";
import {
  Globe,
  Truck,
  Route,
  MapPin,
  Clock,
  Shield,
  BarChart3,
  CheckCircle,
  BadgeCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Multiservicios Express del Noreste | Logística y Transporte",
  description:
    "Más de 25 años de experiencia en soluciones logísticas y transporte de carga. Certificados C-TPAT y OEA. Importaciones, exportaciones, viajes nacionales, rutas door to door y movimientos locales desde Reynosa, México.",
};

const stats = [
  { icon: Clock, value: "25+", label: "Años de Experiencia" },
  { icon: Globe, value: "Nacional", label: "Cobertura Completa" },
  { icon: Shield, value: "24/7", label: "Monitoreo Constante" },
  { icon: Truck, value: "Internacional", label: "Transporte Global" },
];

const services = [
  {
    icon: Globe,
    title: "Importes y Exportaciones",
    description:
      "Transporte de carga internacional con documentación completa y cumplimiento aduanal. Conectamos México con el mundo.",
  },
  {
    icon: Truck,
    title: "Viajes Nacionales",
    description:
      "Cobertura nacional puerta a puerta. Rutas optimizadas para entregas eficientes en todo México.",
  },
  {
    icon: Route,
    title: "Rutas Door to Door",
    description:
      "Servicio integral desde recolección hasta entrega final. Sin intermediarios, máxima confiabilidad.",
  },
  {
    icon: MapPin,
    title: "Movimientos Locales",
    description:
      "Distribución regional y movimientos locales en la zona metropolitana de Reynosa y ciudades fronterizas.",
  },
];

const whyUs = [
  "Certificados C-TPAT y OEA — máxima seguridad en comercio internacional",
  "Tecnología de rastreo GPS en tiempo real en toda nuestra flota",
  "Más de 25 años de experiencia en logística y transporte",
  "Flota propia moderna y en constante renovación",
  "Equipo de operadores capacitados y certificados",
  "Monitoreo 24/7 con personal dedicado",
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <Hero
        imageSrc="/images/camion-traveling.jpg"
        imageAlt="Camión de Multiservicios Express en carretera"
        title="Soluciones Logísticas con +25 Años de Experiencia"
        subtitle="Desde Reynosa, Tamaulipas, conectamos tu carga con todo México y el mundo. Transporte confiable, seguro y a tiempo."
        ctas={[
          { label: "Nuestros Servicios", href: "/servicios", variant: "outline" },
          { label: "Cotiza Ahora", href: "/cotizar", variant: "primary" },
        ]}
      />

      {/* Trust Bar */}
      <section className="bg-primary">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col items-center text-center">
                <stat.icon className="mb-2 h-8 w-8 text-blue-300" />
                <span className="text-2xl font-bold text-white">{stat.value}</span>
                <span className="mt-1 text-sm text-blue-200">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OEA & C-TPAT Certifications */}
      <section className="bg-light-blue py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-dark-text md:text-3xl">
              Certificaciones Internacionales
            </h2>
            <p className="mt-2 text-muted">
              Avalados por los estándares más exigentes de seguridad en la cadena de suministro
            </p>
          </div>
          <div className="flex flex-col items-center justify-center gap-6 sm:flex-row sm:gap-12">
            <div className="flex items-center gap-4 rounded-xl bg-white px-8 py-5 shadow-sm">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent">
                <Shield className="h-7 w-7 text-white" />
              </div>
              <div>
                <p className="text-lg font-bold text-dark-text">C-TPAT</p>
                <p className="text-sm text-muted">Customs-Trade Partnership Against Terrorism</p>
              </div>
            </div>
            <div className="flex items-center gap-4 rounded-xl bg-white px-8 py-5 shadow-sm">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent">
                <BadgeCheck className="h-7 w-7 text-white" />
              </div>
              <div>
                <p className="text-lg font-bold text-dark-text">OEA</p>
                <p className="text-sm text-muted">Operador Económico Autorizado</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Scroller */}
      <ClientScroller />

      {/* Services Overview */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-dark-text md:text-4xl">
              Nuestros Servicios
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted">
              Ofrecemos soluciones logísticas integrales adaptadas a las necesidades
              de tu empresa.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/servicios"
              className="inline-block rounded-lg bg-accent px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
            >
              Ver Todos los Servicios
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-light-blue py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="relative h-80 overflow-hidden rounded-2xl lg:h-[500px]">
              <Image
                src="/images/2-foraneos.jpg"
                alt="Flota de camiones Multiservicios Express"
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="mb-6 text-3xl font-bold text-dark-text md:text-4xl">
                ¿Por Qué Elegirnos?
              </h2>
              <p className="mb-8 text-muted">
                Combinamos décadas de experiencia con tecnología de vanguardia para
                ofrecer un servicio de transporte que supera expectativas.
              </p>
              <ul className="space-y-4">
                {whyUs.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-accent" />
                    <span className="text-dark-text">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-gradient-to-r from-primary to-accent py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <BarChart3 className="mx-auto mb-4 h-12 w-12 text-blue-200" />
          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Solicita tu Cotización Hoy
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-blue-100">
            Cuéntanos sobre tu necesidad de transporte y te enviaremos una
            cotización personalizada sin compromiso.
          </p>
          <Link
            href="/cotizar"
            className="mt-8 inline-block rounded-lg border-2 border-white bg-white px-8 py-3.5 text-sm font-semibold text-primary transition-colors hover:bg-transparent hover:text-white"
          >
            Cotizar Ahora
          </Link>
        </div>
      </section>
    </>
  );
}
