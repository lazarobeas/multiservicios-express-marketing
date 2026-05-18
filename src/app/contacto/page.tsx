import type { Metadata } from "next";
import Hero from "@/components/Hero";
import ContactForm from "@/components/ContactForm";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Contacto | Multiservicios Express del Noreste",
  description:
    "Contáctanos para soluciones de transporte y logística. Estamos en Reynosa, Tamaulipas. Llámanos o envíanos un mensaje.",
};

const contactInfo = [
  {
    icon: MapPin,
    title: "Dirección",
    lines: ["Brecha 101 S/N Ejido El Guerreño", "Reynosa, Tamaulipas, CP 88730"],
  },
  {
    icon: Phone,
    title: "Teléfono",
    lines: ["+52 (899) 925-2262", "+1 (956) 566-3426"],
  },
  {
    icon: Mail,
    title: "Correo Electrónico",
    lines: ["trafico@multiserviciosexpress.com.mx", "soporteadmin@multiserviciosexpress.com.mx"],
  },
  {
    icon: Clock,
    title: "Horario de Atención",
    lines: ["Lunes a Viernes: 8:00 AM - 6:00 PM", "Sábados: 9:00 AM - 2:00 PM"],
  },
];

export default function ContactoPage() {
  return (
    <>
      {/* Hero */}
      <Hero
        title="Contáctanos"
        subtitle="Estamos listos para ayudarte con tu próximo envío"
        imageSrc=""
        imageAlt=""
        gradient
        compact
      />

      {/* Contact Section */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Form */}
            <div>
              <h2 className="mb-2 text-2xl font-bold text-dark-text">
                Envíanos un Mensaje
              </h2>
              <p className="mb-8 text-muted">
                Completa el formulario y te responderemos a la brevedad.
              </p>
              <ContactForm />
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="mb-2 text-2xl font-bold text-dark-text">
                Información de Contacto
              </h2>
              <p className="mb-8 text-muted">
                También puedes contactarnos directamente por cualquiera de estos
                medios.
              </p>

              <div className="space-y-6">
                {contactInfo.map((info) => (
                  <div
                    key={info.title}
                    className="flex gap-4 rounded-lg bg-light-blue p-5"
                  >
                    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-accent">
                      <info.icon className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-dark-text">{info.title}</h3>
                      {info.lines.map((line) => (
                        <p key={line} className="text-sm text-muted">
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Map Placeholder */}
              <div className="mt-8 overflow-hidden rounded-xl border border-gray-200">
                <div className="flex h-64 items-center justify-center bg-gray-100">
                  <div className="text-center">
                    <MapPin className="mx-auto mb-2 h-8 w-8 text-muted" />
                    <p className="text-sm font-medium text-muted">
                      Google Maps
                    </p>
                    <p className="text-xs text-muted">
                      Reynosa, Tamaulipas, México
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
