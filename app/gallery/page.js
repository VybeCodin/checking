'use client';

import { useState, useEffect } from 'react';
import FadeIn from '@/components/FadeIn';

const photos = [
  { src: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&h=600&fit=crop', alt: 'Residential electrical panel upgrade', caption: 'Panel Upgrade — Barry', desc: 'Complete 200-amp panel upgrade for a 3-bedroom home. Replaced outdated fuse box with modern circuit breakers.' },
  { src: 'https://images.unsplash.com/photo-1565608087341-404b25492fee?w=800&h=600&fit=crop', alt: 'Commercial lighting installation', caption: 'Commercial Lighting — Office Fit-Out', desc: 'Energy-efficient LED lighting system installed across a 5,000 sq ft open-plan office space.' },
  { src: 'https://images.unsplash.com/photo-1513828583688-c52646db42da?w=800&h=600&fit=crop', alt: 'EV charger installation', caption: 'EV Charger Install — Residential', desc: 'Level 2 home charging station with dedicated 50-amp circuit. Full permit and inspection included.' },
  { src: 'https://images.unsplash.com/photo-1555963966-b7ae5404b6ed?w=800&h=600&fit=crop', alt: 'Kitchen rewiring project', caption: 'Full Kitchen Rewire', desc: 'Complete rewire of a kitchen renovation, including dedicated circuits for appliances and under-cabinet lighting.' },
  { src: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&h=600&fit=crop', alt: 'Outdoor security lighting', caption: 'Security Lighting — Outdoor', desc: 'Motion-activated security lighting with dusk-to-dawn sensors installed around the full property perimeter.' },
  { src: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=800&h=600&fit=crop', alt: 'Smart home wiring installation', caption: 'Smart Home Wiring', desc: 'Structured wiring for smart home automation including automated lighting, thermostat, and security system.' },
  { src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop', alt: 'Office electrical installation', caption: 'Office Electrical — Commercial', desc: 'Full electrical fit-out for a new commercial office, including data cabling and emergency lighting.' },
  { src: 'https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=800&h=600&fit=crop', alt: 'Recessed lighting design', caption: 'Recessed Lighting Design', desc: 'Custom recessed lighting layout designed to highlight architectural features in a modern living room.' },
  { src: 'https://images.unsplash.com/photo-1523413363574-c30aa1c2a516?w=800&h=600&fit=crop', alt: 'Industrial electrical work', caption: 'Industrial Installation', desc: 'Heavy-duty three-phase electrical installation for a local manufacturing workshop.' },
];

export default function GalleryPage() {
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    const handleKey = (e) => {
      if (activeIndex === null) return;
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') setActiveIndex((i) => (i + 1) % photos.length);
      if (e.key === 'ArrowLeft') setActiveIndex((i) => (i - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex]);

  useEffect(() => {
    document.body.style.overflow = activeIndex !== null ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [activeIndex]);

  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="section-tag">Our Portfolio</span>
          <h1>Project Gallery</h1>
          <p>A look at some of our recent electrical work across Barry</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="gallery-grid">
            {photos.map((photo, i) => (
              <FadeIn key={i} className="gallery-item" delay={(i % 3) * 0.1}>
                <div
                  className="gallery-image-wrap"
                  onClick={() => setActiveIndex(i)}
                  style={{ cursor: 'pointer' }}
                >
                  <img src={photo.src} alt={photo.alt} loading="lazy" />
                  <div className="gallery-overlay">
                    <span>{photo.caption}</span>
                  </div>
                </div>
                <div className="gallery-info">
                  <h3>{photo.caption}</h3>
                  <p>{photo.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {activeIndex !== null && (
        <div className="lightbox" onClick={() => setActiveIndex(null)}>
          <button
            className="lightbox-close"
            onClick={() => setActiveIndex(null)}
            aria-label="Close"
          >
            &times;
          </button>
          <button
            className="lightbox-arrow lightbox-prev"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((activeIndex - 1 + photos.length) % photos.length);
            }}
            aria-label="Previous"
          >
            &#8249;
          </button>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img
              src={photos[activeIndex].src.replace('w=800&h=600', 'w=1400&h=1050')}
              alt={photos[activeIndex].alt}
            />
            <div className="lightbox-caption">{photos[activeIndex].caption}</div>
          </div>
          <button
            className="lightbox-arrow lightbox-next"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((activeIndex + 1) % photos.length);
            }}
            aria-label="Next"
          >
            &#8250;
          </button>
        </div>
      )}

      <section className="cta-section">
        <div className="container">
          <h2>Like what you see?</h2>
          <p>Get in touch to discuss your project. We&apos;d love to add your home or business to our portfolio.</p>
          <a href="/contact" className="btn btn-white btn-arrow">
            Get a Free Quote
          </a>
        </div>
      </section>
    </>
  );
}
