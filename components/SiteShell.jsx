'use client'

import { usePathname } from 'next/navigation'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { CONTACT_INFO } from '@/data/services'

export default function SiteShell({ children }) {
  const pathname = usePathname()
  const isAdmin = pathname?.startsWith('/admin')

  return (
    <>
      {!isAdmin && <Navbar />}
      <main>{children}</main>
      {!isAdmin && <Footer />}
      {!isAdmin && (
        <div className="call-bar">
          <a href={CONTACT_INFO.phoneHref}>
            <i className="ri-phone-fill" aria-hidden="true" />
            Call Now: (417) 373-4862
          </a>
        </div>
      )}
    </>
  )
}
