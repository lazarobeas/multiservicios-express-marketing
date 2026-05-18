"use client";

import { useState } from "react";
import { Send } from "lucide-react";

export default function ContactForm() {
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
        `Error al enviar el formulario. ${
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
          ¡Mensaje enviado con éxito!
        </p>
        <p className="mt-2 text-sm text-green-600">
          Nos pondremos en contacto contigo pronto.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-4 text-sm font-medium text-accent hover:underline"
        >
          Enviar otro mensaje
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
      <input type="hidden" name="subject" value="Nuevo mensaje de contacto - Multiservicios Express" />
      <input type="checkbox" name="botcheck" className="hidden" />

      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-dark-text">
          Nombre completo
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-dark-text transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none"
          placeholder="Tu nombre"
        />
      </div>

      <div>
        <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-dark-text">
          Correo electrónico
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-dark-text transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none"
          placeholder="tu@email.com"
        />
      </div>

      <div>
        <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-dark-text">
          Teléfono
        </label>
        <input
          type="tel"
          id="phone"
          name="phone"
          className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-dark-text transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none"
          placeholder="+52 (899) 123-4567"
        />
      </div>

      <div>
        <label htmlFor="company" className="mb-1.5 block text-sm font-medium text-dark-text">
          Empresa
        </label>
        <input
          type="text"
          id="company"
          name="company"
          className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-dark-text transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none"
          placeholder="Nombre de tu empresa"
        />
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-dark-text">
          Mensaje
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          className="w-full resize-none rounded-lg border border-gray-300 px-4 py-2.5 text-sm text-dark-text transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20 focus:outline-none"
          placeholder="¿Cómo podemos ayudarte?"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-hover disabled:opacity-60 disabled:cursor-not-allowed"
      >
        <Send className="h-4 w-4" />
        {submitting ? "Enviando..." : "Enviar Mensaje"}
      </button>
    </form>
  );
}
