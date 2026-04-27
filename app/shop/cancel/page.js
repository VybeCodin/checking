import Link from 'next/link';

export const metadata = { title: 'Checkout Cancelled' };

export default function CancelPage() {
  return (
    <section className="section" style={{ textAlign: 'center', minHeight: '60vh', display: 'flex', alignItems: 'center' }}>
      <div className="container">
        <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>🤔</div>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#fff', marginBottom: '1rem', letterSpacing: '-0.03em' }}>
          Changed your mind?
        </h1>
        <p style={{ fontSize: '1.15rem', color: '#7B8BA5', maxWidth: 480, margin: '0 auto 2.5rem', lineHeight: 1.7 }}>
          No worries — your checkout was cancelled and you haven&apos;t been charged. Come back whenever you&apos;re ready.
        </p>
        <Link href="/shop" className="btn btn-cta">
          Back to Shop
        </Link>
      </div>
    </section>
  );
}
