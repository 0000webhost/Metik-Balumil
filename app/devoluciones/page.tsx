
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Devoluciones | Jmetik Balamil",
  description:
    "Conoce las políticas de cambios y devoluciones de Jmetik Balamil.",
};

export default function DevolucionesPage() {
  return (
    <main>
      <section className="mx-auto max-w-4xl px-6 py-16">
        <h1 className="mb-6 text-3xl font-bold">
          Cambios y devoluciones
        </h1>

        <p className="mb-4">
          En Jmetik Balamil valoramos cada pieza elaborada
          artesanalmente por nuestras compañeras tejedoras.
        </p>

        <p className="mb-4">
          Si tienes algún inconveniente con tu pedido, contáctanos
          para revisar tu caso y brindarte atención personalizada.
        </p>

        <p>
          Para solicitar asistencia, escríbenos a:
          {" "}
          <a href="mailto:CONTACTO.LARRAINZAR@GMAIL.COM">
            CONTACTO.LARRAINZAR@GMAIL.COM
          </a>
        </p>
      </section>
    </main>
  );
}
