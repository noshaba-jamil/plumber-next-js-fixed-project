// app/layout.jsx
import { Inter, DM_Serif_Display, Syne } from 'next/font/google'
import Script from 'next/script'
import { LOCAL_BUSINESS_SCHEMA, WEBSITE_SCHEMA } from '@/lib/seo'
import SiteShell from '@/components/SiteShell'
import '@/styles/global.css'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.springfieldmoplumber.com'

// Fixes the "metadataBase not set" build warning.
// Intentionally minimal: page-level titles, descriptions and canonicals stay in control.
export const metadata = {
  metadataBase: new URL(SITE_URL),
}

// ── ONE site-wide schema: business + website in a single @graph ──
// Every other page must only ADD page-specific schema (Service, FAQ, Breadcrumb, Article)
// and point back to the business with { '@id': `${SITE_URL}/#business` }.
const { '@context': _businessContext, ...BUSINESS_NODE } = LOCAL_BUSINESS_SCHEMA
const { '@context': _websiteContext, ...WEBSITE_NODE } = WEBSITE_SCHEMA

const SITE_SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    BUSINESS_NODE,
    { ...WEBSITE_NODE, publisher: { '@id': `${SITE_URL}/#business` } },
  ],
}

// ── FONTS via next/font (no render-blocking requests) ──
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const dmSerif = DM_Serif_Display({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-dm-serif',
})

const syne = Syne({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  display: 'swap',
  variable: '--font-syne',
})

export default function RootLayout({ children }) {
  const GA_ID  = process.env.NEXT_PUBLIC_GA_ID  || ''
  const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || ''

  return (
    <html lang="en" className={`${inter.variable} ${dmSerif.variable} ${syne.variable}`}>
      <head>
        {/* ── FAVICON ── */}
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#E8321C" />

        {/* ── ICONS: Remixicon is a stylesheet, so it must be a <link>, not a <script> ── */}
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/remixicon@4.2.0/fonts/remixicon.css"
        />

        {/* ── ONE JSON-LD BLOCK: business + website ── */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(SITE_SCHEMA) }}
        />
      </head>
      <body>
        {/* ── GTM noscript ── */}
        {GTM_ID && (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
              height="0"
              width="0"
              style={{ display: 'none', visibility: 'hidden' }}
            />
          </noscript>
        )}

        <SiteShell>{children}</SiteShell>

        {/* ── THREE.JS (kept for now; move to the homepage hero once HeroCanvas is checked) ── */}
        <Script
          src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"
          strategy="afterInteractive"
        />

        {/* ── GTM ── */}
        {GTM_ID && (
          <Script
            id="gtm-script"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{
              __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`,
            }}
          />
        )}

        {/* ── GA4 ── */}
        {GA_ID && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
              strategy="afterInteractive"
            />
            <Script
              id="ga4-script"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}',{send_page_view:true});
document.addEventListener('click',function(e){
  const a=e.target.closest('a[href^="tel:"]');
  if(a)gtag('event','phone_click',{event_category:'engagement',event_label:a.href});
});`,
              }}
            />
          </>
        )}
      </body>
    </html>
  )
}