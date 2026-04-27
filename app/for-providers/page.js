import Link from 'next/link';
import FadeIn from '@/components/FadeIn';

export const metadata = {
  title: 'For Providers — Healthcare & Wellness Professionals',
  description:
    'Partner with us to offer evidence-based mindfulness tools to your patients and clients.',
  alternates: { canonical: '/for-providers' },
};

const features = [
  {
    icon: '\u{1FA7A}',
    title: 'Clinical Integration',
    desc: 'Prescribe specific meditations and programmes as part of treatment plans for anxiety, depression, and chronic pain.',
  },
  {
    icon: '\u{1F4CB}',
    title: 'Patient Progress Reports',
    desc: 'Access anonymised engagement reports to track patient adherence and outcomes over time.',
  },
  {
    icon: '\u{1F393}',
    title: 'Continuing Education',
    desc: 'Earn CE credits with our evidence-based mindfulness training modules designed for healthcare professionals.',
  },
  {
    icon: '\u{1F91D}',
    title: 'Referral Programme',
    desc: 'Offer your patients discounted access and receive tools to support their wellness journey between visits.',
  },
  {
    icon: '\u{1F52C}',
    title: 'Research-Backed Content',
    desc: 'All programmes are developed with clinical advisors and grounded in peer-reviewed research.',
  },
  {
    icon: '\u{1F6E1}\uFE0F',
    title: 'HIPAA Compliant',
    desc: 'Our platform meets HIPAA requirements so you can confidently recommend it to patients.',
  },
];

export default function ForProvidersPage() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="section-tag">Healthcare Partners</span>
          <h1>For Providers</h1>
          <p>Evidence-based tools to support your patients&apos; mental health</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <FadeIn>
            <div className="section-header">
              <h2>A clinical-grade wellness platform</h2>
              <p>
                Built in collaboration with healthcare professionals to complement
                therapy, not replace it.
              </p>
            </div>
          </FadeIn>
          <div className="services-grid">
            {features.map((f, i) => (
              <FadeIn key={i} className="card" delay={(i % 3) * 0.1}>
                <div className="card-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <FadeIn>
            <h2>Partner with us</h2>
            <p>Join thousands of providers already recommending our platform to their patients.</p>
            <Link href="/contact" className="btn btn-cta-white">
              Become a partner
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
