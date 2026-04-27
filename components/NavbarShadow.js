'use client';

import { useEffect } from 'react';

export default function NavbarShadow() {
  useEffect(() => {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    const handleScroll = () => {
      navbar.style.boxShadow =
        window.scrollY > 10
          ? '0 2px 20px rgba(0,0,0,0.12)'
          : '0 2px 10px rgba(0,0,0,0.08)';
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return null;
}
