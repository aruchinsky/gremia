import { MapPin, Phone } from 'lucide-react'

/* ======================================================
   Public Footer · ADF GREMIA
====================================================== */

export default function PublicFooter() {
  return (
    <footer className="bg-muted/30 border-t border-white/15 relative text-white">
      {/* Volver arriba */}
      <a
        href="#"
        className="
          group absolute -top-5 right-6 inline-flex h-10 w-10
          items-center justify-center rounded-full
          border border-white/20 bg-white/10
          shadow-md backdrop-blur
          text-white hover:text-white
          transition
        "
        aria-label="Volver arriba"
      >
        ↑
      </a>

      {/* Contenido principal */}
      <section className="mx-auto max-w-7xl px-6 py-12 grid gap-10 md:grid-cols-12 text-sm">
        {/* Columna 1 */}
        <div className="md:col-span-5 space-y-4">
          <div className="flex items-center gap-3">
            <img
              src="/images/logo-adf-light.png"
              className="h-12 w-auto"
              alt="ADF Formosa"
            />
            <p className="font-semibold leading-tight text-white drop-shadow-sm">
              Agremiación del Docente Formosa
            </p>
          </div>

          <p className="text-white/80 leading-relaxed drop-shadow-sm">
            Organización sindical docente que defiende los derechos laborales,
            promueve la capacitación permanente y fortalece la participación
            institucional en toda la provincia de Formosa.
          </p>
        </div>

        {/* Columna 2 */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="font-semibold text-white drop-shadow-sm">
            Contacto
          </h4>

          <ul className="space-y-2 text-white/80">
            <li className="flex items-start gap-2">
              <MapPin className="h-4 w-4 text-white shrink-0 opacity-90" />
              <span className="drop-shadow-sm">
                Eva Perón 129 · Formosa Capital
              </span>
            </li>

            <li className="flex items-start gap-2">
              <Phone className="h-4 w-4 text-white shrink-0 opacity-90" />
              <span className="drop-shadow-sm">
                +54 (3704) 437015
              </span>
            </li>
          </ul>
        </div>

        {/* Columna 3 */}
        <div className="md:col-span-4 space-y-4">
          <h4 className="font-semibold text-white drop-shadow-sm">
            GREMIA
          </h4>

          <ul className="space-y-2 text-white/80">
            <li className="drop-shadow-sm">
              Gestión administrativa sindical
            </li>
            <li className="drop-shadow-sm">
              Capacitación y formación continua
            </li>
            <li className="drop-shadow-sm">
              Beneficios para afiliados
            </li>
            <li className="drop-shadow-sm">
              Información legal y estatutaria
            </li>
          </ul>
        </div>
      </section>

      {/* Barra inferior */}
      <section className="border-t border-white/15 bg-muted/40 text-center text-xs">
        <div className="mx-auto max-w-7xl px-6 py-4 text-black/80 drop-shadow-sm">
          © {new Date().getFullYear()} ADF Formosa · Plataforma desarrollada por{' '}
          <strong className="text-black">AIR Sistemas</strong>
        </div>
      </section>
    </footer>
  )
}
