import { useState } from 'react'
import { Link } from '@inertiajs/react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { dashboard, login } from '@/routes'

/* ======================= ROUTES ======================= */

const ROUTES = {
  secretarias: {
    gremial: '/secretarias/gremial',
    educacion: '/secretarias/educacion',
  },
  filiales: (slug: string) => `/filiales/${slug}`,
  prensa: '/prensa',
  beneficios: {
    convenios: '/beneficios/convenios',
    casas: '/beneficios/casas',
    tramites: '/beneficios/tramites',
    legal: '/beneficios/legal',
    pedagogico: '/beneficios/pedagogico',
    nutricional: '/beneficios/nutricional',
  },
  leyes: {
    estatuto: '/leyes/estatuto-docente',
    financiamiento: '/leyes/26075',
    superior: '/leyes/24521',
    tecnica: '/leyes/26058',
    incentivo: '/leyes/25053',
    decreto387: '/leyes/decreto-387',
    provincial: '/leyes/1613',
  },
  historia: {
    resena: '/historia/resena',
    carpa: '/historia/carpa-blanca',
    junta: '/historia/junta-directiva',
    himno: '/historia/himno',
    ubicacion: '/historia/ubicacion',
  },
  contactos: '/contactos',
}

/* ======================= PROPS ======================= */

interface Props {
  auth: any
  open: boolean
  onClose: () => void
}

/* ======================= COMPONENT ======================= */

export default function PublicMobileNav({ auth, open, onClose }: Props) {
  const [openSection, setOpenSection] = useState<string | null>(null)

  const toggleSection = (key: string) =>
    setOpenSection(prev => (prev === key ? null : key))

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Overlay */}
          <motion.div
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.aside
            className="fixed right-0 top-0 z-50 h-full w-[85%] max-w-sm bg-background shadow-xl"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
          >
            {/* Header */}
            <div className="p-4 flex justify-between border-b">
              <p className="font-semibold">Menú</p>
              <Button variant="ghost" size="icon" onClick={onClose}>
                <X />
              </Button>
            </div>

            {/* Content */}
            <div className="p-4 space-y-3 overflow-y-auto h-full pb-32">
              {/* Secretarías */}
              <MobileAccordion
                title="Secretarías"
                open={openSection === 'sec'}
                onToggle={() => toggleSection('sec')}
              >
                <MobileLink href={ROUTES.secretarias.gremial} onClick={onClose}>
                  Secretaría Gremial
                </MobileLink>
                <MobileLink href={ROUTES.secretarias.educacion} onClick={onClose}>
                  Educación y Estadísticas
                </MobileLink>
              </MobileAccordion>

              {/* Filiales */}
              <MobileAccordion
                title="Filiales"
                open={openSection === 'fil'}
                onToggle={() => toggleSection('fil')}
              >
                {[
                  'laguna-blanca','mayor-villafañe','clorinda','el-colorado',
                  'ingeniero-juarez','comandante-fontana','gral-belgrano',
                  'el-espinillo','estanislao-del-campo','tres-lagunas','rio-muerto',
                ].map(f => (
                  <MobileLink
                    key={f}
                    href={ROUTES.filiales(f)}
                    onClick={onClose}
                  >
                    {f.replaceAll('-', ' ')}
                  </MobileLink>
                ))}
              </MobileAccordion>

              <MobileLink href={ROUTES.prensa} onClick={onClose}>
                Prensa ADF
              </MobileLink>

              {/* Beneficios */}
              <MobileAccordion
                title="Beneficios"
                open={openSection === 'ben'}
                onToggle={() => toggleSection('ben')}
              >
                <MobileLink href={ROUTES.beneficios.convenios} onClick={onClose}>Convenios</MobileLink>
                <MobileLink href={ROUTES.beneficios.casas} onClick={onClose}>Casas</MobileLink>
                <MobileLink href={ROUTES.beneficios.tramites} onClick={onClose}>Trámites</MobileLink>
                <MobileLink href={ROUTES.beneficios.legal} onClick={onClose}>Legal</MobileLink>
                <MobileLink href={ROUTES.beneficios.pedagogico} onClick={onClose}>Pedagógico</MobileLink>
                <MobileLink href={ROUTES.beneficios.nutricional} onClick={onClose}>Nutricional</MobileLink>
              </MobileAccordion>

              {/* Leyes */}
              <MobileAccordion
                title="Leyes"
                open={openSection === 'ley'}
                onToggle={() => toggleSection('ley')}
              >
                <MobileLink href={ROUTES.leyes.estatuto} onClick={onClose}>Estatuto Docente</MobileLink>
                <MobileLink href={ROUTES.leyes.financiamiento} onClick={onClose}>Ley 26075</MobileLink>
                <MobileLink href={ROUTES.leyes.superior} onClick={onClose}>Ley 24521</MobileLink>
                <MobileLink href={ROUTES.leyes.tecnica} onClick={onClose}>Ley 26058</MobileLink>
                <MobileLink href={ROUTES.leyes.incentivo} onClick={onClose}>Ley 25053</MobileLink>
                <MobileLink href={ROUTES.leyes.decreto387} onClick={onClose}>Decreto 387</MobileLink>
                <MobileLink href={ROUTES.leyes.provincial} onClick={onClose}>Ley Provincial 1613</MobileLink>
              </MobileAccordion>

              {/* Historia */}
              <MobileAccordion
                title="Historia"
                open={openSection === 'his'}
                onToggle={() => toggleSection('his')}
              >
                <MobileLink href={ROUTES.historia.resena} onClick={onClose}>Reseña histórica</MobileLink>
                <MobileLink href={ROUTES.historia.carpa} onClick={onClose}>Carpa Blanca</MobileLink>
                <MobileLink href={ROUTES.historia.junta} onClick={onClose}>Junta directiva</MobileLink>
                <MobileLink href={ROUTES.historia.himno} onClick={onClose}>Himno</MobileLink>
                <MobileLink href={ROUTES.historia.ubicacion} onClick={onClose}>Ubicación</MobileLink>
              </MobileAccordion>

              <MobileLink href={ROUTES.contactos} onClick={onClose}>
                Contactos
              </MobileLink>

              {/* Auth */}
              <div className="pt-4 border-t space-y-2">
                {auth?.user ? (
                  <Button className="w-full" asChild onClick={onClose as any}>
                    <Link href={dashboard()}>Panel</Link>
                  </Button>
                ) : (
                  <>
                    <Button variant="outline" className="w-full" asChild onClick={onClose as any}>
                      <Link href={login()}>Ingresar</Link>
                    </Button>
                    <Button className="w-full" asChild onClick={onClose as any}>
                      <Link href="/register">Afiliarse</Link>
                    </Button>
                  </>
                )}
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}

/* ======================= HELPERS ======================= */

function MobileAccordion({
  title,
  open,
  onToggle,
  children,
}: any) {
  return (
    <div className="border rounded-lg">
      <button
        onClick={onToggle}
        className="w-full flex justify-between px-3 py-3 font-semibold"
      >
        {title}
        <ChevronDown className={`h-4 w-4 transition ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && <div className="px-3 pb-3 space-y-2">{children}</div>}
    </div>
  )
}

function MobileLink({
  href,
  children,
  onClick,
}: {
  href: string
  children: React.ReactNode
  onClick: () => void
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="block text-sm text-muted-foreground hover:text-foreground"
    >
      {children}
    </Link>
  )
}
