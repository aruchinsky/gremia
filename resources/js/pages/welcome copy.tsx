import { Head, Link, usePage } from '@inertiajs/react'
import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'
import {
  BookOpen,
  Building2,
  Users,
  GraduationCap,
  BarChart3,
  LogIn,
  ArrowRight,
  Plus,
  Menu,
  X,
  ChevronDown,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu'

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { type SharedData } from '@/types'
import { dashboard, login } from '@/routes'

export default function Welcome() {
  const { auth } = usePage<SharedData>().props

  const [mobileOpen, setMobileOpen] = useState(false)
  const [openSection, setOpenSection] = useState<string | null>(null)

  const toggleSection = (key: string) =>
    setOpenSection(prev => (prev === key ? null : key))

  const closeMobile = () => {
    setMobileOpen(false)
    setOpenSection(null)
  }

  // Cerrar con ESC
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeMobile()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Cerrar al pasar a desktop
  useEffect(() => {
    const onResize = () => window.innerWidth >= 768 && closeMobile()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  return (
    <>
      <Head title="ADF · GREMIA" />

      <div className="min-h-screen text-foreground" style={{ backgroundColor: '#0A66A3' }}>
        {/* ================= HEADER ================= */}
        <header className="sticky top-0 z-50 border-b bg-background/70 backdrop-blur">
          <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between gap-3">

            {/* Logo */}
            <div className="flex items-center gap-3">
              <img src="/images/logo-adf-light.png" className="h-10 dark:hidden" />
              <img src="/images/logo-adf-dark.png" className="h-10 hidden dark:block" />
              <div>
                <p className="text-sm font-semibold">Agremiación del Docente</p>
                <p className="text-xs text-muted-foreground">Formosa</p>
              </div>
            </div>

            {/* ================= NAV DESKTOP ================= */}
            <NavigationMenu viewport={false} className="hidden md:block">
              <NavigationMenuList className="flex items-center gap-3">

                <NavDropdown title="Secretarías">
                  <ListItem title="Secretaría Gremial" />
                  <ListItem title="Secretaría de Educación y Estadísticas" />
                </NavDropdown>

                <NavDivider />

                <NavDropdown title="Filiales" cols={2}>
                  {[
                    'Laguna Blanca','Mayor Villafañe','Clorinda','El Colorado',
                    'Ingeniero Juárez','Comandante Fontana','Gral. Belgrano',
                    'El Espinillo','Estanislao del Campo','Tres Lagunas','Río Muerto',
                  ].map(f => <ListItem key={f} title={f} />)}
                </NavDropdown>

                <NavDivider />
                <SimpleNavLink title="Prensa ADF" />
                <NavDivider />

                <NavDropdown title="Beneficios">
                  <ListItem title="Convenios" />
                  <ListItem title="Asesoramiento legal" />
                  <ListItem title="Asesoramiento pedagógico" />
                </NavDropdown>

                <NavDivider />

                <NavDropdown title="Leyes">
                  <ListItem title="Estatuto Docente" />
                  <ListItem title="Ley de Financiamiento Educativo" />
                </NavDropdown>

                <NavDivider />

                <NavDropdown title="Historia">
                  <ListItem title="Reseña histórica" />
                  <ListItem title="Carpa Blanca" />
                  <ListItem title="Himno ADF" />
                </NavDropdown>

                <NavDivider />
                <SimpleNavLink title="Contactos" />
              </NavigationMenuList>
            </NavigationMenu>

            {/* ================= AUTH DESKTOP ================= */}
            <div className="hidden md:flex gap-2">
              {auth.user ? (
                <Button asChild><Link href={dashboard()}>Panel</Link></Button>
              ) : (
                <>
                  <Button variant="outline" asChild>
                    <Link href={login()}><LogIn className="h-4 w-4 mr-2" />Ingresar</Link>
                  </Button>
                  <Button asChild>
                    <Link href="/register">Afiliarse <Plus className="h-4 w-4 ml-2" /></Link>
                  </Button>
                </>
              )}
            </div>

            {/* ================= HAMBURGER ================= */}
            <Button
              variant="outline"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileOpen(true)}
            >
              <Menu />
            </Button>
          </div>
        </header>

        {/* ================= MOBILE DRAWER ================= */}
        <AnimatePresence>
          {mobileOpen && (
            <>
              {/* Overlay */}
              <motion.div
                className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={closeMobile}
              />

              {/* Drawer */}
              <motion.aside
                className="fixed right-0 top-0 z-50 h-full w-[85%] max-w-sm bg-background shadow-xl"
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              >
                <div className="p-4 flex items-center justify-between border-b">
                  <p className="font-semibold">Menú</p>
                  <Button variant="ghost" size="icon" onClick={closeMobile}>
                    <X />
                  </Button>
                </div>

                <div className="p-4 space-y-3 overflow-y-auto h-full pb-32">
                  <MobileAccordion title="Secretarías" open={openSection==='sec'} onToggle={()=>toggleSection('sec')}>
                    <MobileLink title="Secretaría Gremial" onClick={closeMobile} />
                    <MobileLink title="Educación y Estadísticas" onClick={closeMobile} />
                  </MobileAccordion>

                  <MobileAccordion title="Filiales" open={openSection==='fil'} onToggle={()=>toggleSection('fil')}>
                    {['Clorinda','Laguna Blanca','El Colorado'].map(f =>
                      <MobileLink key={f} title={f} onClick={closeMobile} />
                    )}
                  </MobileAccordion>

                  <MobileLink title="Prensa ADF" onClick={closeMobile} />
                  <MobileLink title="Contactos" onClick={closeMobile} />

                  <div className="pt-4 border-t space-y-2">
                    {auth.user ? (
                      <Button className="w-full" asChild onClick={closeMobile as any}>
                        <Link href={dashboard()}>Panel</Link>
                      </Button>
                    ) : (
                      <>
                        <Button variant="outline" className="w-full" asChild onClick={closeMobile as any}>
                          <Link href={login()}>Ingresar</Link>
                        </Button>
                        <Button className="w-full" asChild onClick={closeMobile as any}>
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

        {/* ================= RESTO DEL CONTENIDO ================= */}
                {/* ================= SECCIÓN 1: NOTICIAS + FACEBOOK ================= */}
                <section className="mx-auto max-w-7xl px-6 py-10">
                  <motion.div
                    initial={{ opacity: 0, y: 26 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.55 }}
                    className="grid grid-cols-1 lg:grid-cols-5 gap-6"
                  >
                    {/* 80% Noticias */}
                    <motion.div
                      whileHover={{ scale: 1.01 }}
                      transition={{ duration: 0.2 }}
                      className="lg:col-span-4 bg-white rounded-xl shadow-2xl overflow-hidden"
                    >
                      <NewsCarousel />
                    </motion.div>
        
                    {/* 20% Facebook */}
                    <motion.div
                      whileHover={{ scale: 1.01 }}
                      transition={{ duration: 0.2 }}
                      className="lg:col-span-1 bg-white rounded-xl shadow-2xl p-4"
                    >
                      <FacebookFeed />
                    </motion.div>
                  </motion.div>
                </section>
        
                {/* ================= HERO (FLOTANTE) ================= */}
                <section className="mx-auto max-w-7xl px-6 pb-10">
                  <motion.div
                    initial={{ opacity: 0, y: 26 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55 }}
                    className="bg-white rounded-xl shadow-2xl p-8 lg:p-12"
                  >
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                      <div>
                        <p className="mb-3 text-sm font-medium text-muted-foreground">
                          Plataforma digital institucional
                        </p>
        
                        <h1 className="text-4xl lg:text-5xl font-semibold tracking-tight mb-6">
                          GREMIA
                        </h1>
        
                        <p className="text-lg text-muted-foreground mb-8">
                          Sistema integral de <strong>gestión administrativa</strong> y
                          <strong> capacitación sindical</strong>. Modernizamos el sindicato
                          para estar más cerca de cada afiliado.
                        </p>
        
                        <div className="flex flex-wrap gap-3">
                          <Button size="lg">
                            Conocer el sistema
                            <ArrowRight className="ml-2 h-4 w-4" />
                          </Button>
        
                          <Button size="lg" variant="outline">
                            Ver capacitaciones
                          </Button>
                        </div>
                      </div>
        
                      <Card className="shadow-lg">
                        <CardHeader>
                          <CardTitle>¿Qué es GREMIA?</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3 text-sm text-muted-foreground">
                          <p>
                            GREMIA centraliza en un solo lugar la administración del sindicato,
                            los servicios al afiliado y la formación continua.
                          </p>
                          <p>
                            Diseñado para secretarías, filiales, delegados y conducción,
                            con accesos diferenciados y reportes claros.
                          </p>
                        </CardContent>
                      </Card>
                    </div>
                  </motion.div>
                </section>
        
                {/* ================= FEATURES (FLOTANTE) ================= */}
                <section className="mx-auto max-w-7xl px-6 pb-14">
                  <motion.div
                    initial={{ opacity: 0, y: 26 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55 }}
                    className="bg-white rounded-xl shadow-2xl p-8 lg:p-10"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      <Feature
                        icon={Building2}
                        title="Gestión Administrativa"
                        text="Afiliados, trámites, secretarías y filiales organizadas en un solo sistema."
                      />
        
                      <Feature
                        icon={GraduationCap}
                        title="Capacitaciones"
                        text="Campus virtual con cursos, certificados y formación continua."
                      />
        
                      <Feature
                        icon={Users}
                        title="Beneficios al afiliado"
                        text="Acceso rápido a convenios, asesoramientos y servicios."
                      />
        
                      <Feature
                        icon={BookOpen}
                        title="Marco legal"
                        text="Leyes, resoluciones y estatutos disponibles de forma ordenada."
                      />
        
                      <Feature
                        icon={BarChart3}
                        title="Reportes"
                        text="Estadísticas claras para la conducción y la toma de decisiones."
                      />
                    </div>
                  </motion.div>
                </section>
        
                {/* ================= FOOTER (FLOTANTE) ================= */}
                <section className="mx-auto max-w-7xl px-6 pb-10">
                  <motion.footer
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45 }}
                    className="bg-white rounded-xl shadow-2xl p-8"
                  >
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
                      <div>
                        <p className="font-medium mb-2">ADF Formosa</p>
                        <p className="text-muted-foreground">Eva Perón 129 · Formosa</p>
                        <p className="text-muted-foreground">Tel: +54 (3704) 437015</p>
                      </div>
        
                      <div>
                        <p className="font-medium mb-2">Contacto</p>
                        <p className="text-muted-foreground">prensa@adfformosa.com.ar</p>
                      </div>
        
                      <div className="text-muted-foreground md:text-right">
                        <p>© {new Date().getFullYear()} ADF · Todos los derechos reservados</p>
                        <p>
                          Plataforma desarrollada por <strong>AIR Sistemas</strong>
                        </p>
                      </div>
                    </div>
                  </motion.footer>
                </section>
      </div>
    </>
  )
}

/* ================= ESTILOS Y COMPONENTES ================= */

const navItemClass = `px-2 py-1 text-sm font-medium text-foreground/80 hover:text-foreground`
const dropdownClass = `absolute left-0 top-full mt-2 bg-popover border shadow-md rounded-md`

function NavDivider() { return <span className="h-4 w-px bg-foreground/20" /> }

function SimpleNavLink({ title }: { title: string }) {
  return (
    <NavigationMenuItem>
      <NavigationMenuLink className={navItemClass}>{title}</NavigationMenuLink>
    </NavigationMenuItem>
  )
}

function NavDropdown({ title, children, cols=1 }: any) {
  return (
    <NavigationMenuItem>
      <NavigationMenuTrigger className={navItemClass}>{title}</NavigationMenuTrigger>
      <NavigationMenuContent className={dropdownClass}>
        <ul className={`grid gap-2 p-3 ${cols===2?'grid-cols-2 w-[320px]':'w-[260px]'}`}>
          {children}
        </ul>
      </NavigationMenuContent>
    </NavigationMenuItem>
  )
}

function ListItem({ title }: any) {
  return (
    <li>
      <NavigationMenuLink className="block rounded-md p-3 text-sm hover:bg-accent">
        {title}
      </NavigationMenuLink>
    </li>
  )
}

/* ================= MOBILE ================= */

function MobileAccordion({ title, open, onToggle, children }: any) {
  return (
    <div className="border rounded-lg">
      <button onClick={onToggle} className="w-full flex justify-between px-3 py-3 font-semibold">
        {title}
        <ChevronDown className={`h-4 w-4 ${open?'rotate-180':''}`} />
      </button>
      {open && <div className="px-3 pb-3 space-y-2">{children}</div>}
    </div>
  )
}

function MobileLink({ title, onClick }: any) {
  return (
    <button onClick={onClick} className="block text-sm text-muted-foreground hover:text-foreground">
      {title}
    </button>
  )
}
function NewsCarousel() {
  const noticias = [
    { title: 'Reunión Comisión Directiva', image: '/images/noticia1.jpg' },
    { title: 'Capacitación Docente Provincial', image: '/images/noticia2.jpg' },
    { title: 'Beneficios y convenios vigentes', image: '/images/noticia3.jpg' },
  ]

  return (
    <div className="relative">
      <Carousel className="w-full">
        <CarouselContent>
          {noticias.map((n, i) => (
            <CarouselItem key={i}>
              <div className="relative h-[420px]">
                <img src={n.image} alt={n.title} className="h-full w-full object-cover" />

                <div className="absolute bottom-0 w-full bg-black/55 backdrop-blur-md p-4">
                  <p className="text-white font-medium">{n.title}</p>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        <CarouselPrevious className="left-3" />
        <CarouselNext className="right-3" />
      </Carousel>
    </div>
  )
}

function FacebookFeed() {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold">Facebook ADF</p>
        <span className="text-xs text-muted-foreground">Oficial</span>
      </div>

      <div className="h-[350px] rounded-md bg-muted flex items-center justify-center text-xs text-muted-foreground">
        Contenedor API / Widget Facebook
      </div>

      <p className="text-xs text-muted-foreground">
        (Luego conectamos aquí el feed real de publicaciones.)
      </p>
    </div>
  )
}

function Feature({
  icon: Icon,
  title,
  text,
}: {
  icon: any
  title: string
  text: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35 }}
    >
      <Card className="h-full shadow-md">
        <CardHeader className="flex flex-row items-center gap-3">
          <Icon className="h-5 w-5 text-primary" />
          <CardTitle className="text-base">{title}</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">{text}</CardContent>
      </Card>
    </motion.div>
  )
}