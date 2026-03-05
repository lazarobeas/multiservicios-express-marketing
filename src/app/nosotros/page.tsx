import type { Metadata } from "next";
import Image from "next/image";
import Hero from "@/components/Hero";
import { Shield, Cpu, Lock, Award, BadgeCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Nosotros | Multiservicios Express del Noreste",
  description:
    "Conoce nuestra historia de más de 25 años en el transporte y logística. Certificados OEA y C-TPAT. Desde Reynosa, Tamaulipas, conectamos México con el mundo.",
};

const values = [
  {
    icon: Shield,
    title: "Confiabilidad",
    description:
      "Más de 25 años cumpliendo compromisos de entrega. Nuestra palabra y nuestros tiempos de tránsito lo respaldan.",
  },
  {
    icon: Cpu,
    title: "Tecnología",
    description:
      "Invertimos constantemente en sistemas de rastreo, analítica y comunicación para optimizar cada operación.",
  },
  {
    icon: Lock,
    title: "Seguridad",
    description:
      "Protocolos estrictos de seguridad, monitoreo 24/7 y operadores certificados para proteger tu carga.",
  },
  {
    icon: Award,
    title: "Experiencia",
    description:
      "Décadas de conocimiento en rutas nacionales e internacionales nos permiten anticipar y resolver cualquier reto.",
  },
];

export default function NosotrosPage() {
  return (
    <>
      {/* Hero */}
      <Hero
        imageSrc="/images/3rdview-trucks.jpg"
        imageAlt="Instalaciones de Multiservicios Express del Noreste"
        title="Sobre Nosotros"
        subtitle="Más de 25 años construyendo confianza en cada kilómetro"
        compact
      />

      {/* Company Story */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="mb-6 text-3xl font-bold text-dark-text md:text-4xl">
                Nuestra Historia
              </h2>
              <div className="space-y-4 text-muted leading-relaxed">
                <p>
                  Multiservicios Express del Noreste nació en Reynosa, Tamaulipas,
                  con una visión clara: ofrecer soluciones de transporte confiables
                  que impulsen el crecimiento de las empresas en la región fronteriza
                  y más allá.
                </p>
                <p>
                  Con más de <strong className="text-dark-text">25 años de experiencia</strong>,
                  hemos crecido desde una pequeña operación local hasta convertirnos
                  en un referente del transporte de carga en el noreste de México.
                  Nuestra flota moderna y nuestro equipo dedicado nos permiten
                  atender desde movimientos locales hasta exportaciones
                  internacionales.
                </p>
                <p>
                  A lo largo de los años, hemos invertido constantemente en
                  tecnología, capacitación y expansión de nuestra flota para
                  adaptarnos a las necesidades cambiantes de la industria.
                  Hoy, ofrecemos un servicio integral que combina la experiencia
                  de décadas con las herramientas más modernas del sector.
                </p>
              </div>
            </div>
            <div className="relative h-80 overflow-hidden rounded-2xl lg:h-[450px]">
              <Image
                src="/images/3rdview-trucks.jpg"
                alt="Vista de las instalaciones y flota de Multiservicios Express"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-light-blue py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="relative h-80 overflow-hidden rounded-2xl lg:order-1 lg:h-[400px]">
              <Image
                src="/images/choferes.jpg"
                alt="Equipo de operadores de Multiservicios Express"
                fill
                className="object-cover"
              />
            </div>
            <div className="lg:order-2">
              <h2 className="mb-6 text-3xl font-bold text-dark-text md:text-4xl">
                Nuestro Equipo
              </h2>
              <div className="space-y-4 text-muted leading-relaxed">
                <p>
                  Detrás de cada entrega exitosa hay un equipo humano comprometido.
                  Nuestros operadores son el corazón de Multiservicios Express —
                  profesionales capacitados, con años de experiencia en carretera y
                  un compromiso inquebrantable con la seguridad.
                </p>
                <p>
                  Invertimos en la capacitación continua de todo nuestro personal:
                  desde operadores hasta el equipo de monitoreo y atención al cliente.
                  Cada miembro de nuestro equipo entiende que la carga que transportamos
                  representa el sustento de nuestros clientes.
                </p>
                <p>
                  Contamos con personal de monitoreo dedicado las 24 horas del día,
                  los 7 días de la semana, asegurando que cada envío llegue a su
                  destino de forma segura y puntual.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-dark-text md:text-4xl">
              Certificaciones
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted">
              Contamos con las certificaciones más importantes del sector, avalando
              nuestro compromiso con la seguridad y el cumplimiento internacional.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            <div className="rounded-xl border-2 border-accent/20 bg-light-blue p-8 text-center">
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-accent">
                <BadgeCheck className="h-10 w-10 text-white" />
              </div>
              <h3 className="mb-2 text-xl font-bold text-dark-text">OEA</h3>
              <p className="text-sm font-semibold text-accent">Operador Económico Autorizado</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Certificación otorgada por el SAT que nos acredita como una empresa confiable
                en la cadena de suministro internacional, facilitando operaciones aduaneras
                y garantizando seguridad en el comercio exterior.
              </p>
            </div>

            <div className="rounded-xl border-2 border-accent/20 bg-light-blue p-8 text-center">
              <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-accent">
                <Shield className="h-10 w-10 text-white" />
              </div>
              <h3 className="mb-2 text-xl font-bold text-dark-text">C-TPAT</h3>
              <p className="text-sm font-semibold text-accent">Customs-Trade Partnership Against Terrorism</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Programa de seguridad de la cadena de suministro del U.S. Customs and Border Protection.
                Esta certificación valida nuestros estándares de seguridad para el comercio
                transfronterizo México-Estados Unidos.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-light-blue py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-dark-text md:text-4xl">
              Nuestros Valores
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted">
              Los principios que guían cada decisión y cada kilómetro recorrido.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <div key={value.title} className="text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-light-blue">
                  <value.icon className="h-8 w-8 text-accent" />
                </div>
                <h3 className="mb-2 text-lg font-bold text-dark-text">
                  {value.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
