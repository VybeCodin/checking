import Link from 'next/link';
import FadeIn from '@/components/FadeIn';

export const metadata = {
  title: 'Our Plans — Pricing & Subscriptions',
  description:
    'Choose the plan that fits your life. Free, Plus, and Family plans with guided meditations, sleep tools, and more.',
  alternates: { canonical: '/our-plans' },
};

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    desc: 'Get started with the essentials',
    features: [
      'Daily meditation',
      'Mood check-ins',
      'Breathing exercises',
      '3 sleep soundscapes',
      'Progress tracking',
    ],
    cta: 'Get started',
    highlighted: false,
  },
  {
    name: 'Plus',
    price: '$12.99',
    period: '/month',
    desc: 'Unlock the full experience',
    features: [
      'Everything in Free',
      '1,000+ guided meditations',
      'All sleep stories & music',
      'AI-powered recommendations',
      'Offline downloads',
      'Focus mode playlists',
    ],
    cta: 'Start free trial',
    highlighted: true,
  },
  {
    name: 'Family',
    price: '$19.99',
    period: '/month',
    desc: 'Wellness for up to 6 people',
    features: [
      'Everything in Plus',
      'Up to 6 family members',
      'Kids content library',
      'Family challenges',
      'Individual profiles & progress',
      'Priority support',
    ],
    cta: 'Start free trial',
    highlighted: false,
  },
];

export default function OurPlansPage() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="section-tag">Pricing</span>
          <h1>Our Plans</h1>
          <p>Simple, transparent pricing for every stage of your journey</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="plans-grid">
            {plans.map((plan, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className={`plan-card${plan.highlighted ? ' plan-card-highlighted' : ''}`}>
                  {plan.highlighted && <span className="plan-badge">Most Popular</span>}
                  <h3 className="plan-name">{plan.name}</h3>
                  <div className="plan-price">
                    <span className="price-amount">{plan.price}</span>
                    <span className="price-period">{plan.period}</span>
                  </div>
                  <p className="plan-desc">{plan.desc}</p>
                  <ul className="plan-features">
                    {plan.features.map((f, j) => (
                      <li key={j}>{f}</li>
                    ))}
                  </ul>
                  <Link
                    href="/"
                    className={`btn ${plan.highlighted ? 'btn-primary-nav' : 'btn-outline'}`}
                  >
                    {plan.cta}
                  </Link>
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
              <h2>Frequently asked questions</h2>
            </div>
          </FadeIn>
          <div className="faq-list">
            <FadeIn delay={0}>
              <div className="faq-item">
                <h3>Can I cancel anytime?</h3>
                <p>Yes — cancel anytime from your account settings. No hidden fees or long-term commitments.</p>
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div className="faq-item">
                <h3>How long is the free trial?</h3>
                <p>Both Plus and Family plans come with a 7-day free trial. You won&apos;t be charged until the trial ends.</p>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="faq-item">
                <h3>Is there a yearly discount?</h3>
                <p>Yes! Pay annually and save up to 40% compared to monthly billing.</p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <FadeIn>
            <h2>Not sure which plan is right?</h2>
            <p>Start with Free and upgrade whenever you&apos;re ready. No pressure.</p>
            <Link href="/" className="btn btn-cta-white">
              Get started for free
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
