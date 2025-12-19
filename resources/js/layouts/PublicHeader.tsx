import { Link } from '@inertiajs/react'
import { Menu } from 'lucide-react'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu'
import { Button } from '@/components/ui/button'
import { dashboard, login, home } from '@/routes'

interface Props {
  auth: any
  onOpenMobile: () => void
}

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

export default function PublicHeader({ auth, onOpenMobile }: Props) {
  return (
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

        {/* NAV DESKTOP */}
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

        {/* AUTH DESKTOP */}
        <div className="hidden md:flex gap-2">
          {auth?.user ? (
            <Button asChild>
              <Link href={dashboard()}>Panel</Link>
            </Button>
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

        {/* HAMBURGER */}
        <Button
          variant="outline"
          size="icon"
          className="md:hidden"
          onClick={onOpenMobile}
        >
          <Menu />
        </Button>
      </div>
    </header>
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