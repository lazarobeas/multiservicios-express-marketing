import Link from "next/link";
import { MapPin, Phone, Mail } from "lucide-react";

const quickLinks = [
  { href: "/", label: "Inicio" },
  { href: "/servicios", label: "Servicios" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
  { href: "/cotizar", label: "Cotizar" },
];

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Company info */}
          <div>
            <h3 className="mb-4 text-lg font-bold">
              Multiservicios Express del Noreste
            </h3>
            <p className="mb-4 text-sm leading-relaxed text-blue-200">
              Más de 25 años brindando soluciones logísticas confiables en México
              y el extranjero. Certificados OEA y C-TPAT. Tu carga, nuestra prioridad.
            </p>
            <div className="flex items-start gap-2 text-sm text-blue-200">
              <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0" />
              <span>Reynosa, Tamaulipas, México</span>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="mb-4 text-lg font-bold">Enlaces Rápidos</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-blue-200 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="mb-4 text-lg font-bold">Contacto</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm text-blue-200">
                <Phone className="h-4 w-4 flex-shrink-0" />
                <span>+52 (899) 123-4567</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-blue-200">
                <Mail className="h-4 w-4 flex-shrink-0" />
                <span>contacto@multiserviciosexpress.com</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-blue-200">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0" />
                <span>
                  Blvd. Hidalgo #1234, Col. Industrial
                  <br />
                  Reynosa, Tamaulipas, CP 88730
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright bar */}
      <div className="border-t border-blue-800">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-blue-300">
            &copy; {new Date().getFullYear()} Multiservicios Express del
            Noreste. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
