// app/sitemap.js
const SITE_URL = 'https://www.springfieldmoplumber.com' // no trailing slash

// Update this only when you make a real content change to these pages
const LAST_UPDATED = '2026-11-13'

const STATIC_PATHS = [
  '',
  '/services',
  '/about',
  '/contact',
  '/faq',
  '/service-areas',
  '/blog',
]

const SERVICE_SLUGS = [
  'emergency-plumber-springfield-mo',
  'drain-cleaning-springfield-mo',
  'leak-detection-springfield-mo',
  'pipe-repair-installation-springfield-mo',
  'frozen-pipe-repair-springfield-mo',
  'slab-leak-repair-springfield-mo',
  'water-heater-repair-springfield-mo',
  'water-heater-installation-springfield-mo',
  'tankless-water-heater-installation-springfield-mo',
  'sewer-line-repair-springfield-mo',
  'sewer-camera-inspection-springfield-mo',
  'trenchless-sewer-repair-springfield-mo',
  'hydro-jetting-springfield-mo',
  'toilet-repair-installation-springfield-mo',
  'faucet-fixture-installation-springfield-mo',
  'garbage-disposal-repair-springfield-mo',
  'water-softener-installation-springfield-mo',
  'gas-line-repair-installation-springfield-mo',
  'backflow-testing-springfield-mo',
  'sump-pump-installation-springfield-mo',
  'repiping-springfield-mo',
  'bathroom-kitchen-remodel-plumbing-springfield-mo',
  'commercial-plumber-springfield-mo',
  'new-construction-plumbing-springfield-mo',
]

const CITY_SLUGS = [
  'springfield-mo',
  'nixa-mo',
  'ozark-mo',
  'republic-battlefield-mo',
  'willard-mo',
  'rogersville-mo',
  'strafford-mo',
  'clever-billings-mo',
  'ash-grove-mo',
  'walnut-grove-mo',
  'fair-grove-mo',
  'marshfield-mo',
  'bolivar-mo',
  'mount-vernon-mo',
  'aurora-mo',
  'highlandville-spokane-mo',
  'neosho-mo',
]

const BLOG_POSTS = [
  { slug: 'how-much-does-a-plumber-cost-springfield-mo',     date: '2026-01-08' },
  { slug: 'best-plumber-near-me-springfield-mo',             date: '2026-01-22' },
  { slug: 'plumber-open-24-hours-springfield-missouri',      date: '2026-02-05' },
  { slug: 'how-to-fix-burst-pipe-springfield-mo',            date: '2026-02-19' },
  { slug: 'emergency-plumbing-cost-springfield-mo',          date: '2026-03-05' },
  { slug: 'signs-you-need-drain-cleaning-springfield-mo',    date: '2026-03-19' },
  { slug: 'water-heater-not-working-springfield-mo',         date: '2026-04-01' },
  { slug: 'how-to-prevent-frozen-pipes-springfield-mo',      date: '2026-04-03' },
  { slug: 'sewer-line-repair-vs-replacement-springfield-mo', date: '2026-04-05' },
  { slug: 'leak-detection-springfield-mo-guide',             date: '2026-04-08' },
  { slug: 'why-is-my-water-bill-so-high-springfield-mo',     date: '2026-06-19' },
  { slug: 'how-to-shut-off-water-springfield-mo',            date: '2026-06-20' },
  { slug: 'sewer-backup-warning-signs-springfield-mo',       date: '2026-06-20' },
  { slug: 'tankless-vs-tank-water-heater-springfield-mo',    date: '2026-06-20' },
  { slug: 'plumbing-cost-springfield-mo-2026',               date: '2026-06-20' },
  { slug: 'trenchless-sewer-repair-springfield-mo',          date: '2026-06-20' },
  { slug: 'water-heater-making-noise-springfield-mo',        date: '2026-06-20' },
  { slug: 'how-to-choose-emergency-plumber-springfield-mo',  date: '2026-06-20' },
  { slug: 'signs-you-need-a-plumber-springfield-mo',         date: '2026-06-20' },
  { slug: 'low-water-pressure-springfield-mo',               date: '2026-06-20' },
  { slug: 'plumber-nixa-mo',                                 date: '2026-07-01' },
  { slug: 'plumber-ozark-mo',                                date: '2026-07-02' },
  { slug: 'plumber-republic-mo',                             date: '2026-07-03' },
  { slug: 'plumber-battlefield-mo',                          date: '2026-07-04' },
  { slug: 'toilet-running-constantly-springfield-mo',        date: '2026-08-20' },
  { slug: 'sump-pump-repair-springfield-mo',                 date: '2026-08-20' },
]

export default function sitemap() {
  const lastModified = new Date(LAST_UPDATED)

  const staticPages = STATIC_PATHS.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified,
  }))

  const servicePages = SERVICE_SLUGS.map((slug) => ({
    url: `${SITE_URL}/${slug}`,
    lastModified,
  }))

  const cityPages = CITY_SLUGS.map((city) => ({
    url: `${SITE_URL}/service-areas/${city}`,
    lastModified,
  }))

  const blogPages = BLOG_POSTS.map(({ slug, date }) => ({
    url: `${SITE_URL}/blog/${slug}`,
    lastModified: new Date(date),
  }))

  return [...staticPages, ...servicePages, ...cityPages, ...blogPages]
}