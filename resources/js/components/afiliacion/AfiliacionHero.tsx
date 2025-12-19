import { motion } from 'framer-motion'

export default function AfiliacionHero() {
  return (
    <section className="relative h-[320px] md:h-[380px] overflow-hidden">
      {/* Imagen de fondo */}
      <img
        src="/images/afiliacion-hero.jpg"
        alt="Afiliación ADF"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-primary/70 backdrop-blur-[1px]" />

      {/* Contenido */}
      <div className="relative z-10 h-full flex items-center">
        <div className="mx-auto max-w-7xl px-6 text-white space-y-4">
          <motion.h1
            className="text-3xl md:text-4xl font-bold"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            Afiliación ADF
          </motion.h1>

          <motion.p
            className="max-w-xl text-white/90 text-sm md:text-base leading-relaxed"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Sumate a la Agremiación del Docente Formosa y formá parte del
            sindicato que defiende los derechos de los trabajadores de la
            educación en toda la provincia.
          </motion.p>
        </div>
      </div>
    </section>
  )
}
