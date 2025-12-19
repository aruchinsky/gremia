import { Head } from '@inertiajs/react'
import LandingLayout from '@/layouts/landing-layout'
import AfiliacionHero from '@/components/afiliacion/AfiliacionHero'
import AfiliacionForm from '@/components/afiliacion/AfiliacionForm'
import AfiliacionInfo from '@/components/afiliacion/AfiliacionInfo'

export default function AfiliacionIndex() {
  return (
    <LandingLayout>
      <Head title="Afiliación · ADF Formosa" />

      {/* HERO / BANNER */}
      <AfiliacionHero />

      {/* CONTENIDO */}
      <section className="bg-background">
        <div className="mx-auto max-w-7xl px-6 py-16 grid gap-12 lg:grid-cols-2 items-start">
          
          {/* FORMULARIO */}
          <AfiliacionForm />

          {/* INFO / BENEFICIOS */}
          <AfiliacionInfo />

        </div>
      </section>
    </LandingLayout>
  )
}
