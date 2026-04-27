import Link from 'next/link';
import FadeIn from '@/components/FadeIn';

export const metadata = {
  title: 'For You — Personalised Wellness',
  description:
    'Discover personalised meditation, sleep, and mindfulness tools designed to fit your unique lifestyle and goals.',
  alternates: { canonical: '/for-you' },
};

const features = [
  {
    icon: '\u{1F9D8}',
    title: 'Daily Check-ins',
    desc: 'Start each day with a personalised mood check-in and get tailored recommendations based on how you feel.',
  },
  {
    icon: '\u{1F4CA}',
    title: 'Progress Tracking',
    desc: 'See your meditation streak, sleep trends, and mindfulness minutes all in one beautiful dashboard.',
  },
  {
    icon: '\u{1F3AF}',
    title: 'Goal Setting',
    desc: 'Set personal wellness goals — whether it\'s reducing anxiety, sleeping better, or building focus — and track your journey.',
  },
  {
    icon: '\u{1F916}',
    title: 'AI-Powered Guidance',
    desc: 'Our AI learns your patterns and suggests the right content at the right time, so every session feels made for you.',
  },
  {
    icon: '\u{1F31C}',
    title: 'Sleep Stories',
    desc: 'Drift off to sleep with narrated stories, ambient soundscapes, and calming music tailored to your preferences.',
  },
  {
    icon: '\u{1F4F1}',
    title: 'Offline Access',
    desc: 'Download your favourite meditations and listen anywhere — no internet connection needed.',
  },
];

export default function ForYouPage() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="section-tag">Personal Wellness</span>
          <h1>For You</h1>
          <p>A personalised path to a calmer, more balanced life</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <FadeIn>
            <div className="section-header">
              <h2>Your wellness, your way</h2>
              <p>
                Every mind is different. That&apos;s why we build a unique experience
                around your goals, habits, and preferences.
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
            <h2>Start your personalised journey</h2>
            <p>Take a 2-minute quiz and get a plan tailored just for you.</p>
            <Link href="/" className="btn btn-cta-white">
              Try for free
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
