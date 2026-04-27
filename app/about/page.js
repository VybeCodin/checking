import Link from 'next/link';
import Image from 'next/image';
import FadeIn from '@/components/FadeIn';
import groupMeditation from '@/images/pexels_13870010.jpeg';
import indoorMeditation from '@/images/pexels_6648539.jpeg';

export const metadata = {
  title: 'About Us — Our Story & Mission',
  description:
    'Learn about our mission to make mental wellness accessible to everyone, everywhere.',
  alternates: { canonical: '/about' },
};

const values = [
  {
    icon: '\u{2764}\uFE0F',
    title: 'Compassion First',
    desc: 'Everything we build starts with empathy. We design for real people navigating real challenges.',
  },
  {
    icon: '\u{1F52C}',
    title: 'Science-Backed',
    desc: 'Our content is developed with clinical psychologists, neuroscientists, and meditation teachers.',
  },
  {
    icon: '\u{1F30D}',
    title: 'Accessible to All',
    desc: 'Mental wellness shouldn\'t be a luxury. We offer free tools and partnerships to reach underserved communities.',
  },
  {
    icon: '\u{1F331}',
    title: 'Continuous Growth',
    desc: 'We\'re always learning, iterating, and improving — just like the people who use our app.',
  },
];

const stats = [
  { number: '2014', label: 'Founded' },
  { number: '800+', label: 'Team members' },
  { number: '190+', label: 'Countries served' },
  { number: '100M+', label: 'Lives touched' },
];

const team = [
  { initials: 'SJ', name: 'Sarah Johnson', role: 'CEO & Co-Founder' },
  { initials: 'MR', name: 'Michael Rivera', role: 'CTO & Co-Founder' },
  { initials: 'EW', name: 'Emma Walsh', role: 'Head of Content' },
  { initials: 'DK', name: 'Dr. David Kim', role: 'Chief Science Officer' },
];

export default function AboutPage() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="section-tag">Our Story</span>
          <h1>About Us</h1>
          <p>On a mission to make the world a healthier, happier place</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <FadeIn>
            <div className="section-header">
              <h2>Why we exist</h2>
              <p>
                We started with a simple belief: everyone deserves access to tools
                that support their mental health. What began as a small meditation
                app has grown into a global platform used by over 100 million people
                to reduce stress, sleep better, and live more mindfully.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div style={{ marginTop: '2rem', borderRadius: '1rem', overflow: 'hidden' }}>
              <Image
                src={groupMeditation}
                alt="Group meditation session outdoors on yoga mats"
                style={{ width: '100%', height: 'auto' }}
                placeholder="blur"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="section stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((s, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="stat-card">
                  <div className="stat-number">{s.number}</div>
                  <div className="stat-label">{s.label}</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <FadeIn>
            <div style={{ marginBottom: '2rem', borderRadius: '1rem', overflow: 'hidden' }}>
              <Image
                src={indoorMeditation}
                alt="Indoor meditation practice"
                style={{ width: '100%', height: 'auto' }}
                placeholder="blur"
              />
            </div>
          </FadeIn>
          <FadeIn>
            <div className="section-header">
              <h2>Our values</h2>
              <p>The principles that guide everything we do.</p>
            </div>
          </FadeIn>
          <div className="offerings-grid">
            {values.map((v, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="offering-card">
                  <div className="offering-icon">{v.icon}</div>
                  <h3>{v.title}</h3>
                  <p>{v.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <FadeIn>
            <div className="section-header">
              <h2>Leadership</h2>
              <p>Meet the people driving our mission forward.</p>
            </div>
          </FadeIn>
          <div className="stats-grid">
            {team.map((t, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="stat-card" style={{ textAlign: 'center' }}>
                  <div
                    className="testimonial-avatar"
                    style={{ margin: '0 auto 1rem', width: '64px', height: '64px', fontSize: '1.25rem' }}
                  >
                    {t.initials}
                  </div>
                  <div className="stat-number" style={{ fontSize: '1.25rem' }}>{t.name}</div>
                  <div className="stat-label">{t.role}</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <FadeIn>
            <h2>Join our mission</h2>
            <p>We&apos;re hiring! Come help us make mental wellness accessible to everyone.</p>
            <Link href="/contact" className="btn btn-cta-white">
              Get in touch
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
