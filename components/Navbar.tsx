'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Navbar() {
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsNavOpen(!isNavOpen);
  };

  const closeMenu = () => {
    setIsNavOpen(false);
  };

  return (
    <header
      className="main-header"
      style={{
        backgroundColor: isScrolled ? 'rgba(255, 255, 240, 0.95)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(10px)' : 'none',
        boxShadow: isScrolled ? '0 2px 10px rgba(0,0,0,0.05)' : 'none',
        padding: isScrolled ? '10px 0' : '24px 0',
      }}
    >
      <div className="container header-container">
        <div className="logo">LUXEVOYAGE</div>
        <nav className={`main-nav ${isNavOpen ? 'nav-open' : ''}`}>
          <ul>
            <li><Link href="#home" onClick={closeMenu}>Home</Link></li>
            <li><Link href="#destinations" onClick={closeMenu}>Destinations</Link></li>
            <li><Link href="#categories" onClick={closeMenu}>Categories</Link></li>
            <li><Link href="#trips" onClick={closeMenu}>Trips</Link></li>
            <li><Link href="#account" onClick={closeMenu}>Account</Link></li>
          </ul>
        </nav>
        <button
          className="mobile-menu-toggle"
          aria-label="Toggle Menu"
          onClick={toggleMenu}
        >
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>
  );
}
