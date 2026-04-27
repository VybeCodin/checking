import Link from 'next/link';
import Image from 'next/image';
import FadeIn from '@/components/FadeIn';
import heroImage from '@/images/hero-meditation.png';

export const metadata = {
  title: 'Brandname — Your mind deserves a moment of calm',
  description:
    'Join millions to reduce stress, sleep better, and feel happier with guided meditations, AI guidance, and personalized wellness tools.',
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        {/* Geometric background shapes */}
        <div className="hero-geo hero-geo-1" />
        <div className="hero-geo hero-geo-2" />
        <div className="hero-geo hero-geo-3" />
        <div className="hero-geo hero-geo-4" />
        <div className="hero-geo hero-geo-5" />

        <div className="container hero-container">
          <div className="hero-content">
            <div className="hero-tag">
              <span className="hero-tag-dot" />
              Mindfulness platform
            </div>
            <h1>
              <span className="hero-line-1">Your mind</span>
              <span className="hero-line-2">deserves</span>
              <span className="hero-line-3">
                a moment of <em>calm</em>
              </span>
            </h1>
            <p className="hero-subtitle">
              Guided meditations, AI guidance, and personalised
              wellness — all on one platform built for inner peace.
            </p>
            <div className="hero-actions">
              <Link href="/" className="btn btn-cta">
                Get started free
              </Link>
              <Link href="/" className="btn-cta-outline">
                <span className="play-icon">&#9654;</span>
                Watch demo
              </Link>
            </div>
            <div className="hero-social-proof">
              <div className="avatar-stack">
                <span className="avatar-circle" style={{ background: 'linear-gradient(135deg, #6366F1, #818CF8)' }}>AK</span>
                <span className="avatar-circle" style={{ background: 'linear-gradient(135deg, #10B981, #34D399)' }}>MP</span>
                <span className="avatar-circle" style={{ background: 'linear-gradient(135deg, #7C3AED, #A78BFA)' }}>JT</span>
                <span className="avatar-circle" style={{ background: 'linear-gradient(135deg, #F59E0B, #FBBF24)' }}>SR</span>
              </div>
              <div className="social-proof-text">
                <span className="social-proof-number">100M+</span>
                <span className="social-proof-label">people finding calm</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-card-main">
              <div className="hero-card-image">
                <Image
                  src={heroImage}
                  alt="Meditation session"
                  fill
                  style={{ objectFit: 'cover' }}
                  placeholder="blur"
                />
              </div>
              <div className="hero-card-overlay">
                <span className="hero-card-tag">Featured</span>
                <h3>Letting Go of Stress</h3>
                <p>Guided Program &bull; 21 days</p>
              </div>
            </div>

            <div className="hero-float-card hero-float-rating">
              <div className="rating-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
              <div className="float-card-big">4.9</div>
              <div className="float-card-label">App Store</div>
            </div>

            <div className="hero-float-card hero-float-stats">
              <div className="float-stats-number">70M+</div>
              <div className="float-card-label">Sessions completed</div>
              <div className="float-stats-bar">
                <div className="float-stats-bar-fill" />
              </div>
            </div>

            <div className="hero-float-card hero-float-live">
              <span className="live-dot" />
              <span>2,847 meditating now</span>
            </div>
          </div>
        </div>
      </section>

      {/* Mental Health Toolkit Section */}
      <section className="section toolkit-section">
        <div className="container">
          <div className="toolkit-header">
            <FadeIn>
              <div className="toolkit-tag">Features</div>
              <h2 className="mega-title">
                Mental health<br />
                <span className="gradient-text">toolkit</span>
              </h2>
              <p className="toolkit-desc">
                Explore 1,000+ guided meditations for feeling
                more relaxed — ad-free and always there.
              </p>
            </FadeIn>
          </div>

          <div className="toolkit-cards">
            <FadeIn delay={0}>
              <div className="toolkit-card toolkit-card-lg">
                <div className="toolkit-card-bg toolkit-card-bg-1" />
                <div className="toolkit-card-number">01</div>
                <h3>Guided meditations</h3>
                <p>Hundreds of guided exercises for stress, focus, movement, sleep, and more.</p>
                <div className="toolkit-card-visual">
                  <div className="tk-circle tk-circle-1" />
                  <div className="tk-circle tk-circle-2" />
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div className="toolkit-card">
                <div className="toolkit-card-bg toolkit-card-bg-2" />
                <div className="toolkit-card-number">02</div>
                <h3>AI guidance</h3>
                <p>Personalised recommendations based on your mood and goals.</p>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="toolkit-card">
                <div className="toolkit-card-bg toolkit-card-bg-3" />
                <div className="toolkit-card-number">03</div>
                <h3>Sleep resources</h3>
                <p>Sleepcasts, sleep music, and wind-down exercises to help you rest.</p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section stats-section">
        <div className="container">
          <FadeIn>
            <div className="stats-header">
              <h2>
                Real results,<br />
                real good <span className="gradient-text">vibes</span>
              </h2>
              <p>Our approach is rooted in clinical research and designed by experts in mindfulness and mental health.</p>
            </div>
          </FadeIn>
          <div className="stats-grid">
            <FadeIn delay={0}>
              <div className="stat-card">
                <div className="stat-number">100M+</div>
                <div className="stat-label">Downloads</div>
                <div className="stat-bar"><div className="stat-bar-fill stat-bar-1" /></div>
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div className="stat-card">
                <div className="stat-number">190+</div>
                <div className="stat-label">Countries</div>
                <div className="stat-bar"><div className="stat-bar-fill stat-bar-2" /></div>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="stat-card">
                <div className="stat-number">70M+</div>
                <div className="stat-label">Meditations completed</div>
                <div className="stat-bar"><div className="stat-bar-fill stat-bar-3" /></div>
              </div>
            </FadeIn>
            <FadeIn delay={0.3}>
              <div className="stat-card">
                <div className="stat-number">4.9</div>
                <div className="stat-label">App Store rating</div>
                <div className="stat-bar"><div className="stat-bar-fill stat-bar-4" /></div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Offerings Section */}
      <section className="section offerings-section">
        <div className="container">
          <FadeIn>
            <div className="section-header">
              <h2>For every part of <span className="gradient-text">your day</span></h2>
              <p>Whether you need to focus, relax, move, or sleep — we have something for you.</p>
            </div>
          </FadeIn>
          <div className="offerings-grid">
            <FadeIn delay={0}>
              <div className="offering-card offering-meditate">
                <div className="offering-icon-wrap offering-icon-indigo">
                  <span>&#129495;</span>
                </div>
                <h3>Meditate</h3>
                <p>Find calm with guided and unguided meditation sessions for every experience level.</p>
                <span className="offering-arrow">&rarr;</span>
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div className="offering-card offering-sleep">
                <div className="offering-icon-wrap offering-icon-purple">
                  <span>&#127769;</span>
                </div>
                <h3>Sleep</h3>
                <p>Fall asleep faster with sleepcasts, soundscapes, and relaxing sleep music.</p>
                <span className="offering-arrow">&rarr;</span>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="offering-card offering-move">
                <div className="offering-icon-wrap offering-icon-green">
                  <span>&#127939;</span>
                </div>
                <h3>Move</h3>
                <p>Get active with guided workouts, walking meditations, and mindful movement.</p>
                <span className="offering-arrow">&rarr;</span>
              </div>
            </FadeIn>
            <FadeIn delay={0.3}>
              <div className="offering-card offering-focus">
                <div className="offering-icon-wrap offering-icon-amber">
                  <span>&#127919;</span>
                </div>
                <h3>Focus</h3>
                <p>Stay productive with focus music, timed sessions, and concentration exercises.</p>
                <span className="offering-arrow">&rarr;</span>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section testimonials-section">
        <div className="container">
          <FadeIn>
            <div className="section-header">
              <h2>What people are <span className="gradient-text">saying</span></h2>
            </div>
          </FadeIn>
          <div className="testimonials-grid">
            <FadeIn delay={0}>
              <div className="testimonial-card">
                <div className="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
                <blockquote>&ldquo;This app completely changed my morning routine. I feel calmer and more focused throughout the day.&rdquo;</blockquote>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">AK</div>
                  <div>
                    <div className="author-name">Alex K.</div>
                    <div className="author-role">Member since 2022</div>
                  </div>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div className="testimonial-card">
                <div className="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
                <blockquote>&ldquo;The sleep content is incredible. I used to struggle falling asleep, now I drift off in minutes with the sleepcasts.&rdquo;</blockquote>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">MP</div>
                  <div>
                    <div className="author-name">Maria P.</div>
                    <div className="author-role">Member since 2021</div>
                  </div>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="testimonial-card">
                <div className="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
                <blockquote>&ldquo;As someone new to meditation, the guided sessions made it so approachable. I look forward to my daily practice now.&rdquo;</blockquote>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">JT</div>
                  <div>
                    <div className="author-name">James T.</div>
                    <div className="author-role">Member since 2023</div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-geo cta-geo-1" />
        <div className="cta-geo cta-geo-2" />
        <div className="container">
          <FadeIn>
            <h2>Start your journey <span className="gradient-text">today</span></h2>
            <p>Try it free and see how a few minutes a day can make a big difference.</p>
            <Link href="/" className="btn btn-cta-white">
              Get started for free
            </Link>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
