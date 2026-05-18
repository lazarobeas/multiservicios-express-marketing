import type { Metadata } from "next";
import Hero from "@/components/Hero";
import QuoteForm from "@/components/QuoteForm";
import { CheckCircle, Clock, Shield, FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "Cotizar | Multiservicios Express del Noreste",
  description:
    "Solicita una cotización sin compromiso para transporte de carga. Importaciones o exportaciones, viajes domésticos, rutas door to door y más.",
};

const benefits = [
  {
    icon: FileText,
    title: "Cotización Detallada",
    description: "Recibe un presupuesto completo y transparente, sin costos ocultos.",
  },
  {
    icon: Clock,
    title: "Respuesta Rápida",
    description: "Nuestro equipo responde en menos de 24 horas hábiles.",
  },
  {
    icon: Shield,
    title: "Sin Compromiso",
    description: "Solicitar una cotización es completamente gratis y sin obligación.",
  },
  {
    icon: CheckCircle,
    title: "Solución Personalizada",
    description: "Cada cotización se adapta a las necesidades específicas de tu carga.",
  },
];

export default function CotizarPage() {
  return (
    <>
      {/* Hero */}
      <Hero
        title="Solicita tu Cotización"
        subtitle="Completa el formulario y recibe una propuesta personalizada"
        imageSrc=""
        imageAlt=""
        gradient
        compact
      />

      {/* Quote Section */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-3">
            {/* Form */}
            <div className="lg:col-span-2">
              <h2 className="mb-2 text-2xl font-bold text-dark-text">
                Datos de tu Envío
              </h2>
              <p className="mb-8 text-muted">
                Mientras más detalles nos proporciones, más precisa será tu
                cotización.
              </p>
              <QuoteForm />
            </div>

            {/* Side Panel */}
            <div>
              <div className="sticky top-28 rounded-xl bg-light-blue p-8">
                <h3 className="mb-6 text-xl font-bold text-dark-text">
                  ¿Por qué cotizar con nosotros?
                </h3>
                <div className="space-y-6">
                  {benefits.map((benefit) => (
                    <div key={benefit.title} className="flex gap-3">
                      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-accent">
                        <benefit.icon className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-dark-text">
                          {benefit.title}
                        </h4>
                        <p className="text-sm text-muted">
                          {benefit.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 rounded-lg bg-primary p-5 text-center">
                  <p className="text-sm font-medium text-blue-200">
                    ¿Prefieres hablar directamente?
                  </p>
                  <p className="mt-1 text-lg font-bold text-white">
                    +52 (899) 925-2262
                  </p>
                  <p className="mt-1 text-xs text-blue-300">
                    Lun - Dom: 8:00 AM - 6:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
