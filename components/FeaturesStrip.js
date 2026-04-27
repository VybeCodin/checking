'use client';

import { useEffect, useRef } from 'react';

const features = [
  { target: 15, suffix: '+', label: 'Years Experience' },
  { target: 2500, suffix: '+', comma: true, label: 'Projects Completed' },
  { target: 100, suffix: '%', label: 'Licensed & Insured' },
  { static: '24/7', label: 'Emergency Service' },
];

export default function FeaturesStrip() {
  const stripRef = useRef(null);
  const countersRef = useRef([]);

  useEffect(() => {
    const el = stripRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            countersRef.current.forEach((counter, i) => {
              const feat = features[i];
              if (!counter || feat.static) return;

              const target = feat.target;
              const suffix = feat.suffix || '';
              const useComma = feat.comma;
              const duration = 2000;
              const steps = 60;
              const stepTime = duration / steps;
              const increment = target / steps;
              let current = 0;

              const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                  current = target;
                  clearInterval(timer);
                }
                const display = useComma
                  ? Math.floor(current).toLocaleString()
                  : Math.floor(current);
                counter.textContent = display + suffix;
              }, stepTime);
            });
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="features-strip" ref={stripRef}>
      <div className="features-bg-orb features-bg-orb-1"></div>
      <div className="features-bg-orb features-bg-orb-2"></div>
      <div className="features-bg-orb features-bg-orb-3"></div>
      <div className="container">
        <div className="features-grid">
          {features.map((feat, i) => (
            <div className="feature-item" key={i}>
              <div
                className="feature-number"
                ref={(el) => { countersRef.current[i] = el; }}
              >
                {feat.static || `0${feat.suffix || ''}`}
              </div>
              <div className="feature-label">{feat.label}</div>
              <div className="feature-glow"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
