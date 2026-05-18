import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import {
  Globe,
  Truck,
  Route,
  MapPin,
  Container,
  Box,
  Layers,
  BarChart3,
  Satellite,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Servicios | Multiservicios Express del Noreste",
  description:
    "Conoce nuestros servicios de transporte: importaciones, exportaciones, viajes domésticos, rutas door to door, movimientos locales, renta de unidades y plataformas.",
};

const transportServices = [
  {
    icon: Globe,
    title: "Importaciones o Exportaciones",
    description:
      "Transporte internacional de carga con cumplimiento aduanal completo. Gestionamos toda la documentación necesaria para que tu mercancía cruce fronteras sin contratiempos. Experiencia en rutas México-EUA y conexiones globales.",
    image: "/images/camion-traveling.jpg",
    imageAlt: "Camión en carretera para exportaciones",
  },
  {
    icon: Truck,
    title: "Viajes Nacionales",
    description:
      "Cobertura nacional con rutas optimizadas. Desde envíos de carga completa (FTL) hasta consolidados, cubrimos las principales ciudades y corredores industriales de México con tiempos de tránsito competitivos.",
    image: "/images/2-foraneos.jpg",
    imageAlt: "Camiones foráneos para viajes domésticos",
  },
  {
    icon: Route,
    title: "Rutas Door to Door",
    description:
      "Servicio puerta a puerta sin intermediarios. Nos encargamos de la recolección en origen y la entrega en destino final. Tú descansas, nosotros nos encargamos de toda la cadena logística.",
    image: "/images/3trucks-front.jpg",
    imageAlt: "Flota de camiones para rutas door to door",
  },
  {
    icon: MapPin,
    title: "Movimientos Locales",
    description:
      "Distribución regional eficiente en la zona fronteriza y metropolitana de Reynosa. Ideal para movimientos entre plantas, maquiladoras, bodegas y centros de distribución locales.",
    image: "/images/3rdview-trucks.jpg",
    imageAlt: "Vista de instalaciones para movimientos locales",
  },
];

const specializedServices = [
  {
    icon: Container,
    title: "Unidades",
    description:
      "Renta de unidades tractocamión para operaciones dedicadas. Flota moderna y bien mantenida disponible para contratos a corto y largo plazo.",
  },
  {
    icon: Box,
    title: "Cajas (Dry Box)",
    description:
      "Disponibilidad de cajas secas de 48 y 53 pies. Ideales para carga general, productos industriales y mercancía que requiere protección contra los elementos.",
  },
  {
    icon: Layers,
    title: "Plataformas (Flatbed)",
    description:
      "Transporte en plataforma para carga sobredimensionada, maquinaria industrial, materiales de construcción y cualquier carga que requiera acceso abierto.",
  },
];

const techFeatures = [
  {
    icon: BarChart3,
    title: "Datos y Analítica",
    description:
      "Dashboards personalizados con KPIs en tiempo real. Reportes de desempeño, tiempos de tránsito, y métricas de eficiencia para que tomes decisiones informadas sobre tu cadena de suministro.",
  },
  {
    icon: Satellite,
    title: "Monitoreo 24/7",
    description:
      "Sistema de rastreo GPS en toda la flota con personal de monitoreo dedicado las 24 horas. Alertas en tiempo real, geofencing, y comunicación directa con operadores en todo momento.",
  },
];

export default function ServiciosPage() {
  return (
    <>
      {/* Hero */}
      <Hero
        imageSrc="/images/3trucks-front.jpg"
        imageAlt="Flota de camiones Multiservicios Express"
        title="Nuestros Servicios"
        subtitle="Soluciones logísticas integrales para cada necesidad de transporte"
        compact
      />

      {/* Transport Services */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-dark-text md:text-4xl">
              Servicios de Transporte
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted">
              Cubrimos todas las modalidades de transporte terrestre para
              conectar tu carga con su destino.
            </p>
          </div>

          <div className="space-y-16">
            {transportServices.map((service, index) => (
              <div
                key={service.title}
                className={`grid items-center gap-10 lg:grid-cols-2 ${
                  index % 2 === 1 ? "lg:direction-rtl" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-light-blue">
                    <service.icon className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="mb-3 text-2xl font-bold text-dark-text">
                    {service.title}
                  </h3>
                  <p className="leading-relaxed text-muted">
                    {service.description}
                  </p>
                </div>
                <div
                  className={`relative h-64 overflow-hidden rounded-2xl lg:h-80 ${
                    index % 2 === 1 ? "lg:order-1" : ""
                  }`}
                >
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialized Solutions */}
      <section className="bg-light-blue py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-dark-text md:text-4xl">
              Soluciones Especializadas
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted">
              Equipo y unidades disponibles para requerimientos específicos.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {specializedServices.map((service) => (
              <div
                key={service.title}
                className="rounded-xl bg-white p-8 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-light-blue">
                  <service.icon className="h-6 w-6 text-accent" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-dark-text">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-dark-text md:text-4xl">
              Tecnología al Servicio de tu Carga
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted">
              Invertimos en tecnología para brindarte visibilidad y control
              total de tus envíos.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {techFeatures.map((feature) => (
              <div
                key={feature.title}
                className="rounded-xl border border-gray-100 bg-white p-8 shadow-sm"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent">
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="mb-3 text-xl font-bold text-dark-text">
                  {feature.title}
                </h3>
                <p className="leading-relaxed text-muted">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-primary to-accent py-16">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white">
            ¿Necesitas un servicio especializado?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-blue-100">
            Cuéntanos tu necesidad y diseñamos la solución logística ideal para
            tu empresa.
          </p>
          <Link
            href="/cotizar"
            className="mt-8 inline-block rounded-lg border-2 border-white bg-white px-8 py-3.5 text-sm font-semibold text-primary transition-colors hover:bg-transparent hover:text-white"
          >
            Solicitar Cotización
          </Link>
        </div>
      </section>
    </>
  );
}
