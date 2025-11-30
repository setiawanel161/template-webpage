'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Hero() {
  const [dateType, setDateType] = useState('text');

  return (
    <section id="home" className="hero-section">
        <div className="hero-bg-overlay"></div>
        <div className="container hero-content">
            <h1 className="hero-title">Travel, Curated to Perfection.</h1>
            <p className="hero-subtitle">Discover bespoke journeys designed for refined explorers.</p>

            <div className="search-bar glass-panel">
                <div className="search-field">
                    <label htmlFor="destination">Destination</label>
                    <input type="text" id="destination" placeholder="Where to?" />
                </div>
                <div className="divider"></div>
                <div className="search-field">
                    <label htmlFor="date">Date</label>
                    <input
                      type={dateType}
                      id="date"
                      placeholder="Add dates"
                      onFocus={() => setDateType('date')}
                      onBlur={() => setDateType('text')}
                    />
                </div>
                <div className="divider"></div>
                <div className="search-field">
                    <label htmlFor="guests">Guests</label>
                    <input type="number" id="guests" placeholder="Add guests" min="1" />
                </div>
                <button className="search-btn" aria-label="Search">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                </button>
            </div>

            <div className="hero-ctas">
                <Link href="#destinations" className="btn btn-primary">Explore Destinations</Link>
                <Link href="#trips" className="btn btn-secondary">View Curated Trips</Link>
            </div>
        </div>
    </section>
  )
}
