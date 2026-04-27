import Link from 'next/link';
import FadeIn from '@/components/FadeIn';

export const metadata = {
  title: 'Electrical Services in Barry — Residential, Commercial & Emergency | Sams',
  description:
    'Full range of electrical services in Barry: residential wiring, commercial installations, 24/7 emergency repairs, EV charger installation, panel upgrades, lighting design & smart home wiring.',
  alternates: { canonical: '/services' },
  openGraph: {
    title: 'Electrical Services — Residential, Commercial & Emergency',
    description:
      'Full range of electrical services in Barry: residential wiring, commercial installations, 24/7 emergency repairs, EV charger installation & more.',
    url: '/services',
  },
  twitter: {
    title: 'Electrical Services — Residential, Commercial & Emergency',
    description:
      'Full range of electrical services in Barry: residential wiring, commercial installations, 24/7 emergency repairs, EV chargers & more.',
  },
};

const serviceJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Electrical Services',
  provider: {
    '@type': 'Electrician',
    name: "Sams",
    url: 'https://www.samselectrical.com',
    telephone: '+15551234567',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '24 Windsor Road',
      addressLocality: 'Barry',
      addressCountry: 'GB',
    },
  },
  areaServed: 'Barry',
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Electrical Services',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Residential Wiring', description: 'Full home wiring, rewiring, and electrical upgrades.' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Commercial Electrical', description: 'Design and install commercial electrical systems.' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Emergency Services', description: '24/7 emergency electrical repairs.' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Lighting Design & Installation', description: 'Custom indoor and outdoor lighting solutions.' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Electrical Panel Upgrades', description: 'Upgrade panels to support modern power demands.' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'EV Charger Installation', description: 'Level 2 EV charger installation for home or business.' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Electrical Inspections', description: 'Comprehensive inspections for home buyers and insurance.' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Surge Protection', description: 'Whole-home surge protection systems.' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Smart Home Wiring', description: 'Structured wiring for smart home automation.' } },
    ],
  },
};

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.samselectrical.com/' },
    { '@type': 'ListItem', position: 2, name: 'Services', item: 'https://www.samselectrical.com/services' },
  ],
};

const services = [
  { icon: '\u{1F3E0}', title: 'Residential Wiring', desc: 'Full home wiring, rewiring, and electrical upgrades. We ensure your home meets all safety codes with clean, reliable wiring that lasts for decades.' },
  { icon: '\u{1F3E2}', title: 'Commercial Electrical', desc: 'From office fit-outs to retail spaces, we design and install commercial electrical systems built for performance, safety, and energy efficiency.' },
  { icon: '\u26A0\uFE0F', title: 'Emergency Services', desc: "Electrical emergencies don't wait — neither do we. Our team is available 24/7 with rapid response times to keep you safe." },
  { icon: '\u{1F4A1}', title: 'Lighting Design & Installation', desc: 'Transform your space with custom lighting. We handle everything from recessed lighting and chandeliers to landscape and security lighting.' },
  { icon: '\u26A1', title: 'Electrical Panel Upgrades', desc: 'Outdated panels can be a fire hazard. We upgrade your panel to safely support modern appliances, HVAC systems, and more.' },
  { icon: '\u{1F50C}', title: 'EV Charger Installation', desc: 'Get a Level 2 EV charger installed at your home or business. We handle permits, wiring, and setup for all major charger brands.' },
  { icon: '\u{1F50D}', title: 'Electrical Inspections', desc: 'Comprehensive inspections for home buyers, insurance requirements, or peace of mind. We identify issues before they become problems.' },
  { icon: '\u26A1', title: 'Surge Protection', desc: 'Protect your valuable electronics and appliances with whole-home surge protection systems professionally installed by our team.' },
  { icon: '\u{1F321}\uFE0F', title: 'Smart Home Wiring', desc: 'Future-proof your home with structured wiring for smart thermostats, automated lighting, security systems, and home entertainment.' },
];

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <span className="section-tag">Our Expertise</span>
          <h1>Electrical Services in Barry</h1>
          <p>Comprehensive residential &amp; commercial electrical solutions for every need</p>
        </div>
      </section>

      {/* Services */}
      <section className="section">
        <div className="container">
          <div className="services-grid">
            {services.map((s, i) => (
              <FadeIn key={i} className="card" delay={(i % 3) * 0.1}>
                <div className="card-icon">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container">
          <h2>Need electrical work done?</h2>
          <p>
            Get in touch for a free estimate. We&apos;ll assess your needs and provide a transparent,
            no-obligation quote.
          </p>
          <Link href="/contact" className="btn btn-white btn-arrow">
            Contact Us Today
          </Link>
        </div>
      </section>
    </>
  );
}
