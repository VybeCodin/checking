import Link from 'next/link';
import FadeIn from '@/components/FadeIn';

export const metadata = {
  title: 'For Business — Employee Wellness Solutions',
  description:
    'Boost employee wellbeing and productivity with our workplace mindfulness and mental health programmes.',
  alternates: { canonical: '/for-business' },
};

const benefits = [
  {
    icon: '\u{1F4C8}',
    title: 'Boost Productivity',
    desc: 'Teams that meditate regularly report 14% higher focus and productivity levels.',
  },
  {
    icon: '\u{1F91D}',
    title: 'Reduce Burnout',
    desc: 'Give employees tools to manage stress before it becomes burnout. Retain your best talent.',
  },
  {
    icon: '\u{1F3E2}',
    title: 'Enterprise Dashboard',
    desc: 'Track engagement and wellbeing trends across your organisation with anonymised analytics.',
  },
  {
    icon: '\u{1F4B0}',
    title: 'Reduce Healthcare Costs',
    desc: 'Companies using our platform see an average 23% reduction in stress-related health claims.',
  },
  {
    icon: '\u{1F465}',
    title: 'Team Challenges',
    desc: 'Build culture with group meditation challenges, leaderboards, and shared wellness goals.',
  },
  {
    icon: '\u{1F512}',
    title: 'Privacy First',
    desc: 'Individual usage data is never shared with employers. Employees can use the app with full confidence.',
  },
];

const stats = [
  { number: '5,000+', label: 'Companies worldwide' },
  { number: '23%', label: 'Reduction in stress claims' },
  { number: '32%', label: 'Less employee turnover' },
  { number: '4.8', label: 'Average user rating' },
];

export default function ForBusinessPage() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="section-tag">Workplace Wellness</span>
          <h1>For Business</h1>
          <p>Invest in your team&apos;s mental health and watch performance soar</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <FadeIn>
            <div className="section-header">
              <h2>Why leading companies choose us</h2>
              <p>
                From startups to Fortune 500 companies, organisations trust us to
                support employee wellbeing at scale.
              </p>
            </div>
          </FadeIn>
          <div className="services-grid">
            {benefits.map((b, i) => (
              <FadeIn key={i} className="card" delay={(i % 3) * 0.1}>
                <div className="card-icon">{b.icon}</div>
                <h3>{b.title}</h3>
                <p>{b.desc}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="section stats-section">
        <div className="container">
          <FadeIn>
            <div className="stats-header">
              <h2>Trusted by thousands of organisations</h2>
              <p>Real results from real companies investing in employee wellbeing.</p>
            </div>
          </FadeIn>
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

      <section className="cta-section">
        <div className="container">
          <FadeIn>
            <h2>Ready to support your team?</h2>
            <p>Get a demo and see how easy it is to bring wellness to your workplace.</p>
            <Link href="/contact" className="btn btn-cta-white">
              Request a demo
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
