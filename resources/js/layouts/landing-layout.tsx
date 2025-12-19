import PublicHeader from '@/layouts/PublicHeader'
import PublicMobileNav from '@/layouts/PublicMobileNav'
import PublicFooter from '@/layouts/PublicFooter'
import { usePage } from '@inertiajs/react'
import { ReactNode, useState } from 'react'

export default function LandingLayout({ children }: { children: ReactNode }) {
  const { auth } = usePage().props as any
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#0A66A3] text-foreground">
      <PublicHeader
        auth={auth}
        onOpenMobile={() => setMobileOpen(true)}
      />

      <PublicMobileNav
        auth={auth}
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <main>{children}</main>

      <PublicFooter />
    </div>
  )
}
