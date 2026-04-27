'use client';

import { useState } from 'react';
import FadeIn from '@/components/FadeIn';

const products = [
  {
    id: 'starter',
    name: 'Starter Pack',
    description: '7-day introductory meditation course to build your daily practice.',
    price: 9.99,
    icon: '🌱',
    color: 'green',
    tag: 'Beginner',
  },
  {
    id: 'sleep_series',
    name: 'Sleep Series',
    description: '21-night sleep program with sleepcasts & soundscapes.',
    price: 19.99,
    icon: '🌙',
    color: 'purple',
    tag: 'Popular',
  },
  {
    id: 'focus_flow',
    name: 'Focus & Flow',
    description: '14-day focus & productivity meditation program.',
    price: 14.99,
    icon: '🎯',
    color: 'amber',
    tag: null,
  },
  {
    id: 'essential',
    name: 'Essential Bundle',
    description: '30-day guided meditation program with sleep content.',
    price: 24.99,
    icon: '✨',
    color: 'indigo',
    tag: 'Best value',
  },
  {
    id: 'deep_calm',
    name: 'Deep Calm Collection',
    description: 'Full access to 200+ premium meditations & sleep resources.',
    price: 49.99,
    icon: '🧘',
    color: 'indigo',
    tag: null,
  },
  {
    id: 'lifetime',
    name: 'Lifetime Access',
    description: 'Unlock everything — forever. All current & future content.',
    price: 149.99,
    icon: '♾️',
    color: 'gradient',
    tag: 'Premium',
  },
];

const colorMap = {
  green: { bg: 'rgba(16, 185, 129, 0.1)', border: 'rgba(16, 185, 129, 0.15)', text: '#34D399' },
  purple: { bg: 'rgba(124, 58, 237, 0.1)', border: 'rgba(124, 58, 237, 0.15)', text: '#A78BFA' },
  amber: { bg: 'rgba(245, 158, 11, 0.1)', border: 'rgba(245, 158, 11, 0.15)', text: '#FBBF24' },
  indigo: { bg: 'rgba(99, 102, 241, 0.1)', border: 'rgba(99, 102, 241, 0.15)', text: '#818CF8' },
  gradient: { bg: 'rgba(99, 102, 241, 0.1)', border: 'rgba(99, 102, 241, 0.25)', text: '#818CF8' },
};

export default function ShopPage() {
  const [loadingId, setLoadingId] = useState(null);

  async function handleBuy(productId) {
    setLoadingId(productId);
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert(data.error || 'Something went wrong');
      }
    } catch {
      alert('Failed to start checkout. Please try again.');
    } finally {
      setLoadingId(null);
    }
  }

  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="section-tag">Shop</span>
          <h1>
            Meditation <span className="gradient-text">programs</span>
          </h1>
          <p>
            One-time purchases — no subscriptions. Pick a program and start your journey today.
          </p>
        </div>
      </section>

      <section className="section shop-section">
        <div className="container">
          <div className="shop-grid">
            {products.map((product, i) => {
              const colors = colorMap[product.color];
              const isLifetime = product.id === 'lifetime';
              return (
                <FadeIn key={product.id} delay={i * 0.08}>
                  <div className={`shop-card${isLifetime ? ' shop-card-featured' : ''}`}>
                    {product.tag && (
                      <span
                        className="shop-tag"
                        style={{
                          background: colors.bg,
                          color: colors.text,
                          borderColor: colors.border,
                        }}
                      >
                        {product.tag}
                      </span>
                    )}
                    <div
                      className="shop-icon-wrap"
                      style={{
                        background: colors.bg,
                        borderColor: colors.border,
                      }}
                    >
                      <span>{product.icon}</span>
                    </div>
                    <h3>{product.name}</h3>
                    <p className="shop-desc">{product.description}</p>
                    <div className="shop-price">
                      <span className="shop-price-dollar">$</span>
                      <span className="shop-price-amount">
                        {Math.floor(product.price)}
                      </span>
                      <span className="shop-price-cents">
                        .{String(Math.round((product.price % 1) * 100)).padStart(2, '0')}
                      </span>
                    </div>
                    <button
                      className={`shop-buy-btn${isLifetime ? ' shop-buy-btn-primary' : ''}`}
                      onClick={() => handleBuy(product.id)}
                      disabled={loadingId === product.id}
                    >
                      {loadingId === product.id ? (
                        <span className="shop-spinner" />
                      ) : (
                        'Buy now'
                      )}
                    </button>
                  </div>
                </FadeIn>
              );
            })}
          </div>

          <FadeIn delay={0.3}>
            <div className="shop-trust">
              <div className="shop-trust-item">
                <span className="shop-trust-icon">🔒</span>
                <span>Secure checkout via Stripe</span>
              </div>
              <div className="shop-trust-item">
                <span className="shop-trust-icon">↩️</span>
                <span>30-day money-back guarantee</span>
              </div>
              <div className="shop-trust-item">
                <span className="shop-trust-icon">📱</span>
                <span>Instant access on all devices</span>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
