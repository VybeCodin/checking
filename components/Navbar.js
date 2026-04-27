'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link href="/" className="navbar-brand">
          <span className="brand-dot"></span>
          <span className="brand-text">brandname</span>
        </Link>

        <ul className="navbar-links">
          <li><Link href="/for-you">For You</Link></li>
          <li><Link href="/for-business">For Business</Link></li>
          <li><Link href="/for-providers">For Providers</Link></li>
          <li><Link href="/our-plans">Our Plans</Link></li>
          <li><Link href="/resources">Resources</Link></li>
          <li><Link href="/about">About</Link></li>
          <li><Link href="/shop">Shop</Link></li>
        </ul>

        <div className="navbar-actions">
          <Link href="/" className="nav-login">Log in</Link>
          <Link href="/" className="btn btn-primary-nav">Free</Link>
        </div>

        <button
          className={`mobile-toggle${menuOpen ? ' active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {menuOpen && (
        <div className="mobile-menu">
          <ul>
            <li><Link href="/for-you" onClick={() => setMenuOpen(false)}>For You</Link></li>
            <li><Link href="/for-business" onClick={() => setMenuOpen(false)}>For Business</Link></li>
            <li><Link href="/for-providers" onClick={() => setMenuOpen(false)}>For Providers</Link></li>
            <li><Link href="/our-plans" onClick={() => setMenuOpen(false)}>Our Plans</Link></li>
            <li><Link href="/resources" onClick={() => setMenuOpen(false)}>Resources</Link></li>
            <li><Link href="/about" onClick={() => setMenuOpen(false)}>About</Link></li>
            <li><Link href="/shop" onClick={() => setMenuOpen(false)}>Shop</Link></li>
          </ul>
          <div className="mobile-menu-actions">
            <Link href="/" className="nav-login">Log in</Link>
            <Link href="/" className="btn btn-primary-nav">Free</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
