import Link from 'next/link';

export const metadata = { title: 'Purchase Successful' };

export default function SuccessPage() {
  return (
    <section className="section" style={{ textAlign: 'center', minHeight: '60vh', display: 'flex', alignItems: 'center' }}>
      <div className="container">
        <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>🎉</div>
        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#fff', marginBottom: '1rem', letterSpacing: '-0.03em' }}>
          You&apos;re all set!
        </h1>
        <p style={{ fontSize: '1.15rem', color: '#7B8BA5', maxWidth: 480, margin: '0 auto 2.5rem', lineHeight: 1.7 }}>
          Your purchase was successful. Check your email for access instructions and get ready to begin your journey.
        </p>
        <Link href="/shop" className="btn btn-cta">
          Back to Shop
        </Link>
      </div>
    </section>
  );
}
