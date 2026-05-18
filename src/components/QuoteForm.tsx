"use client";

import { useState } from "react";
import { Send } from "lucide-react";

const serviceOptions = [
  "Importacions y Exportaciones",
  "Viajes Domésticos",
  "Rutas Door to Door",
  "Movimientos Locales",
  "Renta de Unidades",
  "Cajas (Dry Box)",
  "Plataformas (Flatbed)",
  "Otro",
];

export default function QuoteForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    setSubmitting(true);

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Submission failed");
      }
      setSubmitted(true);
      form.reset();
    } catch (err) {
      alert(
        `Error al enviar la solicitud. ${
          err instanceof Error ? err.message : "Intenta de nuevo."
        }`
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-xl bg-green-50 p-8 text-center">
        <p className="text-lg font-semibold text-green-800">
          ¡Solicitud de cotización enviada!
        </p>
        <p className="mt-2 text-sm text-green-600">
          Nuestro equipo revisará tu solicitud y te contactará en breve.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-4 text-sm font-medium text-accent hover:underline"
        >
          Enviar otra solicitud
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <input
        type="hidden"
        name="access_key"
        value={process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? ""}
      />
      <input type="hidden" name="subject" value="Nueva solicitud de cotización - Multiservicios Express" />
      <input type="checkbox" name="botcheck" className="hidden" />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="quote-name" className="mb-1.5 block text-sm font-medium text-dark-text">
            Nombre completo *
          </label>
          <input
            type="text"
            id="quote-name"
            name="name"
            required
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-dark-text transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none"
            placeholder="Tu nombre"
          />
        </div>

        <div>
          <label htmlFor="quote-company" className="mb-1.5 block text-sm font-medium text-dark-text">
            Empresa
          </label>
          <input
            type="text"
            id="quote-company"
            name="company"
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-dark-text transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none"
            placeholder="Nombre de tu empresa"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="quote-email" className="mb-1.5 block text-sm font-medium text-dark-text">
            Correo electrónico *
          </label>
          <input
            type="email"
            id="quote-email"
            name="email"
            required
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-dark-text transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none"
            placeholder="tu@email.com"
          />
        </div>

        <div>
          <label htmlFor="quote-phone" className="mb-1.5 block text-sm font-medium text-dark-text">
            Teléfono *
          </label>
          <input
            type="tel"
            id="quote-phone"
            name="phone"
            required
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-dark-text transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none"
            placeholder="+52 (899) 925-2262"
          />
        </div>
      </div>

      <div>
        <label htmlFor="quote-service" className="mb-1.5 block text-sm font-medium text-dark-text">
          Tipo de servicio *
        </label>
        <select
          id="quote-service"
          name="service"
          required
          className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-dark-text transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none"
        >
          <option value="">Selecciona un servicio</option>
          {serviceOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="quote-origin" className="mb-1.5 block text-sm font-medium text-dark-text">
            Origen
          </label>
          <input
            type="text"
            id="quote-origin"
            name="origin"
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-dark-text transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none"
            placeholder="Ciudad de origen"
          />
        </div>

        <div>
          <label htmlFor="quote-destination" className="mb-1.5 block text-sm font-medium text-dark-text">
            Destino
          </label>
          <input
            type="text"
            id="quote-destination"
            name="destination"
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-dark-text transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none"
            placeholder="Ciudad de destino"
          />
        </div>
      </div>

      <div>
        <label htmlFor="quote-cargo" className="mb-1.5 block text-sm font-medium text-dark-text">
          Descripción de la carga
        </label>
        <textarea
          id="quote-cargo"
          name="cargo_description"
          rows={3}
          className="w-full resize-none rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-dark-text transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none"
          placeholder="Tipo de mercancía, dimensiones, etc."
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="quote-weight" className="mb-1.5 block text-sm font-medium text-dark-text">
            Peso estimado (kg)
          </label>
          <input
            type="text"
            id="quote-weight"
            name="weight"
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-dark-text transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none"
            placeholder="Ej: 5,000 kg"
          />
        </div>

        <div>
          <label htmlFor="quote-date" className="mb-1.5 block text-sm font-medium text-dark-text">
            Fecha preferida
          </label>
          <input
            type="date"
            id="quote-date"
            name="preferred_date"
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-dark-text transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="quote-notes" className="mb-1.5 block text-sm font-medium text-dark-text">
          Notas adicionales
        </label>
        <textarea
          id="quote-notes"
          name="notes"
          rows={3}
          className="w-full resize-none rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-dark-text transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none"
          placeholder="Información adicional relevante"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover disabled:opacity-60 disabled:cursor-not-allowed"
      >
        <Send className="h-4 w-4" />
        {submitting ? "Enviando..." : "Solicitar Cotización"}
      </button>
    </form>
  );
}
