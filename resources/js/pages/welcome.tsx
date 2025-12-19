import { MapPin, Phone, Instagram, Facebook, Twitter, Music2 } from 'lucide-react'
import { ChevronRightCircle } from 'lucide-react'
import { Head, Link, usePage } from '@inertiajs/react'
import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'
import FacebookPage from '@/components/FacebookPage'
import { route } from 'ziggy-js'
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
import { dashboard, login, afiliacion, home } from '@/routes'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.05 },
  }),
}


/* ========================================================= */
/* ======================= ROUTES ========================== */
/* ========================================================= */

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
interface Noticia {
  id: number
  titulo: string
  contenido: string
  imagen?: string
  created_at: string
}


export default function Welcome() {
    const { auth, noticias = [] } = usePage<SharedData & {
    noticias?: Noticia[]
    }>().props



  const [mobileOpen, setMobileOpen] = useState(false)
  const [openSection, setOpenSection] = useState<string | null>(null)

  const toggleSection = (key: string) =>
    setOpenSection(prev => (prev === key ? null : key))

  const closeMobile = () => {
    setMobileOpen(false)
    setOpenSection(null)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeMobile()
    const onResize = () => window.innerWidth >= 768 && closeMobile()
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <>
      <Head title="ADF · GREMIA" />

      <div className="min-h-screen text-foreground" style={{ backgroundColor: '#0A66A3' }}>
        {/* ================= HEADER ================= */}
        <header className="sticky top-0 z-50 border-b bg-background/70 backdrop-blur">
          <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
{/* Logo */}
<Link
  href={home()}
  className="flex items-center gap-3 hover:opacity-90 transition"
>
  <img
    src="/images/logo-adf-light.png"
    className="h-10 dark:hidden"
    alt="ADF Formosa"
  />
  <img
    src="/images/logo-adf-dark.png"
    className="h-10 hidden dark:block"
    alt="ADF Formosa"
  />
  <div>
    <p className="text-sm font-semibold">Agremiación del Docente</p>
    <p className="text-xs text-muted-foreground">Formosa</p>
  </div>
</Link>

            {/* ================= NAV DESKTOP ================= */}
            <NavigationMenu viewport={false} className="hidden md:block">
              <NavigationMenuList className="flex items-center gap-3">

                <NavDropdown title="Secretarías">
                  <ListItem title="Secretaría Gremial" href={ROUTES.secretarias.gremial} />
                  <ListItem title="Secretaría de Educación y Estadísticas" href={ROUTES.secretarias.educacion} />
                </NavDropdown>

                <NavDivider />

                <NavDropdown title="Filiales" cols={2}>
                  {[
                    'Laguna-Blanca','Mayor-Villafañe','Clorinda','El-Colorado',
                    'Ingeniero-Juarez','Comandante-Fontana','Gral-Belgrano',
                    'El-Espinillo','Estanislao-Del-Campo','Tres-Lagunas','Rio-Muerto',
                  ].map(f => (
                    <ListItem
                      key={f}
                      title={f.replaceAll('-', ' ')}
                      href={ROUTES.filiales(f)}
                    />
                  ))}
                </NavDropdown>

                <NavDivider />
                <SimpleNavLink title="Prensa ADF" href={ROUTES.prensa} />
                <NavDivider />

                <NavDropdown title="Beneficios">
                  <ListItem title="Convenios con hoteles" href={ROUTES.beneficios.convenios} />
                  <ListItem title="Casas para el docente" href={ROUTES.beneficios.casas} />
                  <ListItem title="Trámites" href={ROUTES.beneficios.tramites} />
                  <ListItem title="Asesoramiento legal" href={ROUTES.beneficios.legal} />
                  <ListItem title="Asesoramiento pedagógico" href={ROUTES.beneficios.pedagogico} />
                  <ListItem title="Asesoramiento nutricional" href={ROUTES.beneficios.nutricional} />
                </NavDropdown>

                <NavDivider />

                <NavDropdown title="Leyes">
                  <ListItem title="Estatuto Docente" href={ROUTES.leyes.estatuto} />
                  <ListItem title="Ley 26075" href={ROUTES.leyes.financiamiento} />
                  <ListItem title="Ley 24521" href={ROUTES.leyes.superior} />
                  <ListItem title="Ley 26058" href={ROUTES.leyes.tecnica} />
                  <ListItem title="Ley 25053" href={ROUTES.leyes.incentivo} />
                  <ListItem title="Decreto 387" href={ROUTES.leyes.decreto387} />
                  <ListItem title="Ley Provincial 1613" href={ROUTES.leyes.provincial} />
                </NavDropdown>

                <NavDivider />

                <NavDropdown title="Historia">
                  <ListItem title="Reseña histórica" href={ROUTES.historia.resena} />
                  <ListItem title="Carpa Blanca" href={ROUTES.historia.carpa} />
                  <ListItem title="Junta directiva" href={ROUTES.historia.junta} />
                  <ListItem title="Himno ADF" href={ROUTES.historia.himno} />
                  <ListItem title="Ubicación" href={ROUTES.historia.ubicacion} />
                </NavDropdown>

                <NavDivider />
                <SimpleNavLink title="Contactos" href={ROUTES.contactos} />
              </NavigationMenuList>
            </NavigationMenu>

            {/* ================= AUTH DESKTOP ================= */}
            <div className="hidden md:flex gap-2">
              {auth.user ? (
                <Button asChild><Link href={dashboard()}>Panel</Link></Button>
              ) : (
                <>
                  <Button variant="outline" asChild>
                    <Link href={login()}>Ingresar</Link>
                  </Button>
                  <Button asChild>
                    <Link href="/register">Afiliarse</Link>
                  </Button>
                </>
              )}
            </div>

            {/* ================= HAMBURGER ================= */}
            <Button variant="outline" size="icon" className="md:hidden" onClick={() => setMobileOpen(true)}>
              <Menu />
            </Button>
          </div>
        </header>

        {/* ================= MOBILE DRAWER ================= */}
        <AnimatePresence>
          {mobileOpen && (
            <>
              <motion.div
                className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={closeMobile}
              />

              <motion.aside
                className="fixed right-0 top-0 z-50 h-full w-[85%] max-w-sm bg-background shadow-xl"
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              >
                <div className="p-4 flex justify-between border-b">
                  <p className="font-semibold">Menú</p>
                  <Button variant="ghost" size="icon" onClick={closeMobile}><X /></Button>
                </div>

                <div className="p-4 space-y-3 overflow-y-auto h-full pb-32">
                  {/* ==== MISMO CONTENIDO QUE DESKTOP ==== */}
                  <MobileAccordion title="Secretarías" open={openSection==='sec'} onToggle={()=>toggleSection('sec')}>
                    <MobileLink href={ROUTES.secretarias.gremial} onClick={closeMobile}>Secretaría Gremial</MobileLink>
                    <MobileLink href={ROUTES.secretarias.educacion} onClick={closeMobile}>Educación y Estadísticas</MobileLink>
                  </MobileAccordion>

                  <MobileAccordion title="Filiales" open={openSection==='fil'} onToggle={()=>toggleSection('fil')}>
                    {[
                      'laguna-blanca','mayor-villafañe','clorinda','el-colorado',
                      'ingeniero-juarez','comandante-fontana','gral-belgrano',
                      'el-espinillo','estanislao-del-campo','tres-lagunas','rio-muerto',
                    ].map(f => (
                      <MobileLink key={f} href={ROUTES.filiales(f)} onClick={closeMobile}>
                        {f.replaceAll('-', ' ')}
                      </MobileLink>
                    ))}
                  </MobileAccordion>

                  <MobileLink href={ROUTES.prensa} onClick={closeMobile}>Prensa ADF</MobileLink>

                  <MobileAccordion title="Beneficios" open={openSection==='ben'} onToggle={()=>toggleSection('ben')}>
                    <MobileLink href={ROUTES.beneficios.convenios} onClick={closeMobile}>Convenios</MobileLink>
                    <MobileLink href={ROUTES.beneficios.casas} onClick={closeMobile}>Casas</MobileLink>
                    <MobileLink href={ROUTES.beneficios.tramites} onClick={closeMobile}>Trámites</MobileLink>
                    <MobileLink href={ROUTES.beneficios.legal} onClick={closeMobile}>Legal</MobileLink>
                    <MobileLink href={ROUTES.beneficios.pedagogico} onClick={closeMobile}>Pedagógico</MobileLink>
                    <MobileLink href={ROUTES.beneficios.nutricional} onClick={closeMobile}>Nutricional</MobileLink>
                  </MobileAccordion>

                  <MobileAccordion title="Leyes" open={openSection==='ley'} onToggle={()=>toggleSection('ley')}>
                    <MobileLink href={ROUTES.leyes.estatuto} onClick={closeMobile}>Estatuto Docente</MobileLink>
                    <MobileLink href={ROUTES.leyes.financiamiento} onClick={closeMobile}>Ley 26075</MobileLink>
                    <MobileLink href={ROUTES.leyes.superior} onClick={closeMobile}>Ley 24521</MobileLink>
                    <MobileLink href={ROUTES.leyes.tecnica} onClick={closeMobile}>Ley 26058</MobileLink>
                    <MobileLink href={ROUTES.leyes.incentivo} onClick={closeMobile}>Ley 25053</MobileLink>
                    <MobileLink href={ROUTES.leyes.decreto387} onClick={closeMobile}>Decreto 387</MobileLink>
                    <MobileLink href={ROUTES.leyes.provincial} onClick={closeMobile}>Ley Provincial 1613</MobileLink>
                  </MobileAccordion>

                  <MobileAccordion title="Historia" open={openSection==='his'} onToggle={()=>toggleSection('his')}>
                    <MobileLink href={ROUTES.historia.resena} onClick={closeMobile}>Reseña histórica</MobileLink>
                    <MobileLink href={ROUTES.historia.carpa} onClick={closeMobile}>Carpa Blanca</MobileLink>
                    <MobileLink href={ROUTES.historia.junta} onClick={closeMobile}>Junta directiva</MobileLink>
                    <MobileLink href={ROUTES.historia.himno} onClick={closeMobile}>Himno</MobileLink>
                    <MobileLink href={ROUTES.historia.ubicacion} onClick={closeMobile}>Ubicación</MobileLink>
                  </MobileAccordion>

                  <MobileLink href={ROUTES.contactos} onClick={closeMobile}>Contactos</MobileLink>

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
                              className="lg:col-span-4 rounded-xl shadow-2xl overflow-hidden h-[420px]"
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
                        <section className="mx-auto max-w-7xl px-6 pb-14">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, ease: 'easeOut' }}
                            className="
                            relative overflow-hidden
                            rounded-2xl shadow-2xl
                            bg-gradient-to-br from-white via-white to-primary/5
                            p-8 lg:p-14
                            "
                        >
                            {/* Glow decorativo */}
                            <div className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center relative z-10">
                            {/* TEXTO */}
                            <div>
                                <div className="flex flex-wrap items-center gap-2 mb-4">
                                <span className="rounded-full bg-primary/10 px-4 py-1 text-xs font-semibold text-primary">
                                    ADF · Gremio docente oficial
                                </span>

                                <span className="rounded-full bg-emerald-100 text-emerald-700 px-3 py-1 text-xs font-semibold">
                                    +30 años defendiendo derechos
                                </span>
                                </div>

                                <h1 className="text-4xl lg:text-5xl font-bold tracking-tight mb-6 leading-tight">
                                Agremiación del Docente
                                <span className="block text-primary">Formosa</span>
                                </h1>

                                <p className="text-lg text-muted-foreground mb-8 max-w-xl">
                                El principal gremio docente de la provincia, afiliado a <strong>CTERA</strong>.
                                Defendemos derechos laborales, promovemos salarios dignos y fortalecemos
                                la educación pública.
                                </p>

<div className="mt-10 grid grid-cols-1 lg:grid-cols-5 gap-8 items-stretch">
  {/* CONTADORES */}
  <div className="lg:col-span-3 grid grid-cols-3 gap-6 items-center rounded-lg border bg-white/80 p-4 shadow-sm">
    <StatCounter value={4760} label="Afiliados" />
    <StatCounter value={15} label="Filiales" />
    <StatCounter value={65} label="Años de historia" />
  </div>

  {/* TESTIMONIO */}
  <div className="lg:col-span-2 flex items-stretch">
    <TestimonioRotativo />
  </div>
</div>

                                

{/* CTA + Redes */}
<div className="mt-12 pt-8 border-t border-primary/10">
  <div className="flex flex-col sm:flex-row sm:items-center gap-6">
    {/* CTA */}
    <div className="flex gap-3">
      <Button size="lg" className="text-base shadow-lg">
        <Link href={afiliacion()}>AFILIATE HOY</Link>
        <ArrowRight className="ml-2 h-4 w-4" />
      </Button>

      <Button size="lg" variant="outline">
        Conocer más
      </Button>
    </div>

    {/* REDES */}
    <div className="flex items-center gap-3">
      <SocialButton
        href="https://www.facebook.com/adfformosa"
        icon={Facebook}
        label="Facebook"
        variant="facebook"
      />

      <SocialButton
        href="https://www.instagram.com/adfformosa"
        icon={Instagram}
        label="Instagram"
        variant="instagram"
      />

      <SocialButton
        href="#"
        icon={Music2}
        label="TikTok"
        variant="tiktok"
      />

      <SocialButton
        href="#"
        icon={Twitter}
        label="X"
        variant="x"
      />
    </div>
  </div>
</div>

                            </div>

                            {/* CARD INFO */}
                        <Card className="shadow-xl overflow-hidden">
                        <div className="relative aspect-video bg-black">
                            <video
                            src="/videos/adf-institucional.mp4"
                            controls
                            poster="/images/video-cover.jpg"
                            className="h-full w-full object-cover"
                            />
                        </div>

                        <CardContent className="text-sm text-muted-foreground py-4">
                            Conocé el trabajo institucional de ADF en toda la provincia.
                        </CardContent>
                        </Card>

                            </div>
                        </motion.div>
                        </section>

                
                        {/* ================= FEATURES (FLOTANTE) ================= */}
                        <SectionNoticias noticias={noticias} />
                
                        <SectionUbicacion />
                        <Footer />

      </div>
    </>
  )
}

/* ================= COMPONENTES ================= */

const navItemClass = `
  relative
  px-2 py-1
  text-sm font-medium
  text-foreground/70

  bg-transparent
  border-none
  rounded-none
  shadow-none

  after:absolute after:left-0 after:-bottom-0.5
  after:h-[1px] after:w-0
  after:bg-current
  after:transition-all after:duration-300

  hover:text-foreground
  hover:bg-transparent
  hover:after:w-full

  focus:bg-transparent
  active:bg-transparent

  data-[state=open]:bg-transparent
  data-[state=open]:text-foreground

  focus:outline-none
  focus:ring-0
`



const dropdownClass = `absolute left-0 top-full mt-2 bg-popover border shadow-md rounded-md`

function NavDivider() { return <span className="h-4 w-px bg-foreground/20" /> }

function SimpleNavLink({ title, href }: { title: string; href: string }) {
  return (
    <NavigationMenuItem>
      <NavigationMenuLink asChild>
        <Link href={href} className={navItemClass}>{title}</Link>
      </NavigationMenuLink>
    </NavigationMenuItem>
  )
}

function NavDropdown({ title, children, cols = 1 }: any) {
  return (
    <NavigationMenuItem>
      <NavigationMenuTrigger className={navItemClass}>{title}</NavigationMenuTrigger>
      <NavigationMenuContent className={dropdownClass}>
        <ul className={`grid gap-2 p-3 ${cols === 2 ? 'grid-cols-2 w-[320px]' : 'w-[260px]'}`}>
          {children}
        </ul>
      </NavigationMenuContent>
    </NavigationMenuItem>
  )
}

function ListItem({ title, href }: { title: string; href: string }) {
  return (
    <li>
      <NavigationMenuLink asChild>
        <Link href={href} className="block rounded-md p-3 text-sm hover:bg-accent">
          {title}
        </Link>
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
        <ChevronDown className={`h-4 w-4 ${open ? 'rotate-180' : ''}`} />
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
function NewsCarousel() {
  const noticias = [
    { title: 'Encuentro docente en Laguna Blanca', image: '/images/noticia1.jpg' },
    { title: 'Jornada Nacional de Lucha', image: '/images/noticia2.jpg' },
    { title: '¡ADF entregó los premios del Mes de la Educación!', image: '/images/noticia3.jpg' },
    { title: 'Gremios docentes de Formosa advierten', image: '/images/noticia4.jpg' },
    { title: 'Aumento salarial', image: '/images/noticia5.jpg' },
  ]

  const [api, setApi] = useState<any>(null)

  // ▶ autoplay cada 4 segundos
  useEffect(() => {
    if (!api) return

    const interval = setInterval(() => {
      if (api.canScrollNext()) {
        api.scrollNext()
      } else {
        api.scrollTo(0) // vuelve al inicio
      }
    }, 4000)

    return () => clearInterval(interval)
  }, [api])

  return (
    <div className="relative">
      <Carousel
        className="w-full"
        setApi={setApi}
        opts={{
          loop: true,
          align: 'start',
        }}
      >
        <CarouselContent>
          {noticias.map((n, i) => (
            <CarouselItem key={i}>
              <div className="relative h-[420px]">
                <img
                  src={n.image}
                  alt={n.title}
                  className="h-full w-full object-cover"
                />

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

      <FacebookPage />

      <p className="text-xs text-muted-foreground">
        Publicaciones oficiales de ADF Prensa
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

/* ======================================================
   Ubicación ADF
====================================================== */
function SectionUbicacion() {
  return (
    <section id="ubicacion" className="bg-background border-t py-16">
      <div className="mx-auto max-w-7xl px-6 space-y-8">
        <HeaderSection
          title="Ubicación"
          description="Agremiación del Docente Formosa · Sede Central"
        />

        <div className="grid gap-8 md:grid-cols-12">
          {/* Mapa */}
          <div className="md:col-span-8 rounded-xl overflow-hidden border bg-card shadow-sm">
            <iframe
              className="h-[340px] w-full"
              src="https://www.google.com/maps?q=Eva%20Perón%20129%20Formosa&output=embed"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
            />
          </div>

          {/* Info */}
          <div className="md:col-span-4 flex flex-col gap-4 text-sm text-muted-foreground">
            <InfoBlock
              label="Ubicación"
              value="Formosa Capital"
              icon={<MapPin className="h-4 w-4 text-primary" />}
            />

            <InfoBlock
              label="Dirección"
              value="Eva Perón 129"
              icon={<Building2 className="h-4 w-4 text-primary" />}
            />

            <InfoBlock
              label="Teléfono"
              value="+54 (3704) 437015"
              icon={<Phone className="h-4 w-4 text-primary" />}
            />

            <div>
              <div className="text-xs font-semibold uppercase tracking-wide text-foreground/80 flex items-center gap-2">
                <Instagram className="h-4 w-4 text-primary" />
                <span>Redes Sociales</span>
              </div>

              <div className="mt-2 space-y-2">
                <a
                  href="https://www.instagram.com/adfformosa"
                  target="_blank"
                  className="flex items-center gap-2 hover:text-primary transition-colors"
                >
                  <Instagram className="h-4 w-4" />
                  <span>@adfformosa</span>
                </a>

                <a
                  href="https://www.facebook.com/adfformosa"
                  target="_blank"
                  className="flex items-center gap-2 hover:text-primary transition-colors"
                >
                  <Facebook className="h-4 w-4" />
                  <span>ADF Formosa</span>
                </a>
              </div>
            </div>

            <Button className="w-fit">Contacto</Button>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ======================================================
   Footer GREMIA
====================================================== */
function Footer() {
  return (
    <footer className="bg-muted/30 border-t border-white/15 relative text-white">
      {/* volver arriba */}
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

      <section className="mx-auto max-w-7xl px-6 py-12 grid gap-10 md:grid-cols-12 text-sm">
        {/* Col 1 */}
        <div className="md:col-span-5 space-y-4">
          <div className="flex items-center gap-3">
            <img src="/images/logo-adf-light.png" className="h-12 w-auto" />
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

        {/* Col 2 */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="font-semibold text-white drop-shadow-sm">Contacto</h4>

          <ul className="space-y-2 text-white/80">
            <li className="flex items-start gap-2">
              <MapPin className="h-4 w-4 text-white shrink-0 opacity-90" />
              <span className="drop-shadow-sm">Eva Perón 129 · Formosa Capital</span>
            </li>

            <li className="flex items-start gap-2">
              <Phone className="h-4 w-4 text-white shrink-0 opacity-90" />
              <span className="drop-shadow-sm">+54 (3704) 437015</span>
            </li>
          </ul>
        </div>

        {/* Col 3 */}
        <div className="md:col-span-4 space-y-4">
          <h4 className="font-semibold text-white drop-shadow-sm">GREMIA</h4>
          <ul className="space-y-2 text-white/80">
            <li className="drop-shadow-sm">Gestión administrativa sindical</li>
            <li className="drop-shadow-sm">Capacitación y formación continua</li>
            <li className="drop-shadow-sm">Beneficios para afiliados</li>
            <li className="drop-shadow-sm">Información legal y estatutaria</li>
          </ul>
        </div>
      </section>

      <section className="border-t border-white/15 bg-muted/40 text-center text-xs">
        <div className="mx-auto max-w-7xl px-6 py-4 text-black/80 drop-shadow-sm">
          © {new Date().getFullYear()} ADF Formosa · Plataforma desarrollada por{' '}
          <strong className="text-black">AIR Sistemas</strong>
        </div>
      </section>
    </footer>
  )
}


/* ======================================================
   Helpers
====================================================== */

function HeaderSection({ title, description }: { title: string; description?: string }) {
  return (
    <div className="space-y-2">
      <motion.h2
        className="text-xl font-semibold text-foreground md:text-2xl flex items-center gap-2"
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.3 }}
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          className="text-sm text-muted-foreground md:text-base max-w-3xl leading-relaxed"
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.35, delay: 0.05 }}
        >
          {description}
        </motion.p>
      )}
    </div>
  )
}

function InfoBlock({ label, value, icon }: { label: string; value: string; icon?: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <div className="text-xs font-semibold uppercase tracking-wide text-foreground/80 flex items-center gap-2">
        {icon && <span>{icon}</span>}
        <span>{label}</span>
      </div>
      <div className="text-sm text-muted-foreground">{value}</div>
    </div>
  )
}

/* ======================================================
   Noticias
====================================================== */
function SectionNoticias({ noticias }: { noticias: any[] }) {
  return (
    <section id="noticias" className="bg-muted/20 border-b py-16">
      <div className="mx-auto max-w-7xl px-4 space-y-8">
        <HeaderSection
          title="Últimas noticias"
          description="Actualizaciones institucionales, comunicados y novedades académicas."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {noticias.length ? (
            noticias.map((n, i) => (
              <motion.article
                key={n.id}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                className="overflow-hidden rounded-lg border bg-card text-card-foreground shadow-sm flex flex-col"
              >
                {n.imagen && (
                  <div className="relative h-40 w-full overflow-hidden">
                    <img src={n.imagen} alt={n.titulo} className="h-full w-full object-cover" />
                    <div className="absolute bottom-2 left-2 rounded-md bg-background/80 px-2 py-1 text-[0.7rem] font-medium text-foreground shadow">
                      {new Date(n.created_at).toLocaleDateString("es-AR", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </div>
                  </div>
                )}

                <div className="flex flex-col flex-1 p-4">
                  <h4 className="text-base font-semibold leading-snug text-foreground">{n.titulo}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground line-clamp-3">{n.contenido}</p>

                  <div className="mt-4">
                    <Button
                      asChild
                      variant="ghost"
                      size="sm"
                      className="px-0 font-semibold text-primary hover:text-primary/80 hover:bg-transparent"
                    >
                      <Link href={`/noticias/${n.id}`} className="inline-flex items-center">
                        Leer más
                        <ChevronRightCircle className="ml-1 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </motion.article>
            ))
          ) : (
            <p className="text-sm text-muted-foreground">No hay noticias disponibles.</p>
          )}
        </div>

        <div className="flex">
          <Button asChild variant="link" className="mx-auto text-primary hover:text-primary/80">
            <Link href={`/noticias`} target="_blank" className="inline-flex items-center">
              Ver más noticias
              <ChevronRightCircle className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

/* ======================================================
   Botón de redes sociales
====================================================== */
function SocialButton({
  href,
  icon: Icon,
  label,
  variant = 'default',
}: {
  href: string
  icon: any
  label: string
  variant?: 'facebook' | 'instagram' | 'tiktok' | 'x' | 'default'
}) {
  const variants: Record<string, string> = {
    facebook:
      'hover:bg-[#1877F2]/10 hover:text-[#1877F2] hover:border-[#1877F2]',
    instagram:
      'hover:bg-gradient-to-tr hover:from-pink-500/10 hover:via-purple-500/10 hover:to-orange-500/10 hover:text-pink-500 hover:border-pink-500',
    tiktok:
      'hover:bg-black/5 hover:text-black hover:border-black',
    x:
      'hover:bg-black/5 hover:text-black hover:border-black',
    default:
      'hover:text-primary hover:border-primary',
  }

  return (
    <a
      href={href}
      target="_blank"
      aria-label={label}
      className={`
        inline-flex h-11 w-11 items-center justify-center
        rounded-full border bg-background shadow-sm
        text-muted-foreground
        transition-all hover:-translate-y-0.5
        ${variants[variant]}
      `}
    >
      <Icon className="h-5 w-5" />
    </a>
  )
}

/* ======================================================
   Contador animado de afiliados
====================================================== */
function StatCounter({
  value,
  label,
}: {
  value: number
  label: string
}) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let start = 0
    const duration = 1200
    const step = Math.ceil(value / (duration / 16))

    const interval = setInterval(() => {
      start += step
      if (start >= value) {
        setCount(value)
        clearInterval(interval)
      } else {
        setCount(start)
      }
    }, 16)

    return () => clearInterval(interval)
  }, [value])

  return (
    <div className="text-center">
      <p className="text-3xl font-bold text-primary">{count.toLocaleString()}</p>
      <p className="text-xs uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
    </div>
  )
}

/* ======================================================
   Testimonios rotativos
====================================================== */
function TestimonioRotativo() {
  const testimonios = [
    {
      nombre: 'María G.',
      texto: 'ADF siempre estuvo presente cuando más lo necesitábamos.',
    },
    {
      nombre: 'Carlos R.',
      texto: 'Gracias al gremio logramos mejoras reales en condiciones laborales.',
    },
    {
      nombre: 'Ana P.',
      texto: 'La capacitación docente que brinda ADF es fundamental.',
    },
  ]

  const [index, setIndex] = useState(0)

  useEffect(() => {
    const i = setInterval(() => {
      setIndex(prev => (prev + 1) % testimonios.length)
    }, 5000)

    return () => clearInterval(i)
  }, [])

    return (
    <motion.div
        key={index}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="
        w-full h-full
        rounded-xl
        bg-gradient-to-br from-primary/10 via-white to-white
        border border-primary/20
        p-6
        flex flex-col justify-center
        shadow-sm
        "
    >
        <p className="italic text-sm text-foreground leading-relaxed">
        “{testimonios[index].texto}”
        </p>

        <p className="mt-4 text-xs font-semibold text-primary">
        — {testimonios[index].nombre}
        </p>
    </motion.div>
    )

}


