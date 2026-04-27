import Link from 'next/link';
import FadeIn from '@/components/FadeIn';

export const metadata = {
  title: 'Resources — Articles, Guides & Research',
  description:
    'Explore our library of articles, guides, and research on meditation, sleep, stress management, and mental wellness.',
  alternates: { canonical: '/resources' },
};

const categories = [
  {
    icon: '\u{1F4D6}',
    title: 'Meditation Guides',
    desc: 'Step-by-step guides for beginners and experienced meditators alike.',
    count: '45 articles',
  },
  {
    icon: '\u{1F634}',
    title: 'Sleep Science',
    desc: 'Evidence-based tips and research on how to improve your sleep quality.',
    count: '32 articles',
  },
  {
    icon: '\u{1F9E0}',
    title: 'Stress & Anxiety',
    desc: 'Practical strategies for managing stress and reducing anxiety in daily life.',
    count: '28 articles',
  },
  {
    icon: '\u{1F3CB}\uFE0F',
    title: 'Mindful Movement',
    desc: 'Yoga, stretching, and movement practices to connect mind and body.',
    count: '20 articles',
  },
  {
    icon: '\u{1F52C}',
    title: 'Research & Studies',
    desc: 'Peer-reviewed studies and clinical research behind our methods.',
    count: '15 papers',
  },
  {
    icon: '\u{1F3A7}',
    title: 'Podcasts & Talks',
    desc: 'Listen to expert interviews, guided sessions, and wellness conversations.',
    count: '60 episodes',
  },
];

const featured = [
  {
    title: 'How 10 Minutes of Meditation Changes Your Brain',
    category: 'Research',
    readTime: '6 min read',
  },
  {
    title: 'The Beginner\'s Guide to Mindfulness',
    category: 'Meditation',
    readTime: '8 min read',
  },
  {
    title: '5 Breathing Exercises for Instant Calm',
    category: 'Stress & Anxiety',
    readTime: '4 min read',
  },
];

export default function ResourcesPage() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="section-tag">Learn & Grow</span>
          <h1>Resources</h1>
          <p>Expert-backed articles, guides, and research to support your wellness journey</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <FadeIn>
            <div className="section-header">
              <h2>Featured articles</h2>
            </div>
          </FadeIn>
          <div className="featured-articles">
            {featured.map((a, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="featured-article-card">
                  <span className="article-category">{a.category}</span>
                  <h3>{a.title}</h3>
                  <span className="article-meta">{a.readTime}</span>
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
              <h2>Browse by topic</h2>
              <p>Find the content that matters most to you.</p>
            </div>
          </FadeIn>
          <div className="services-grid">
            {categories.map((c, i) => (
              <FadeIn key={i} className="card" delay={(i % 3) * 0.1}>
                <div className="card-icon">{c.icon}</div>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
                <span className="resource-count">{c.count}</span>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <FadeIn>
            <h2>Stay in the loop</h2>
            <p>Get weekly wellness tips and new articles delivered to your inbox.</p>
            <Link href="/contact" className="btn btn-cta-white">
              Subscribe
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
