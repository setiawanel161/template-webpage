'use client';

import { useIntersectionObserver } from '../hooks/useIntersectionObserver';
import Link from 'next/link';

export default function Recommendations() {
  const addRef = useIntersectionObserver();

  return (
    <section id="trips" className="section recommendations-section">
        <div className="container recommendations-layout">
            <div className="recommendations-text">
                <h2 className="section-title">Trips Tailored For You</h2>
                <p>Experience the world&apos;s most exclusive destinations, hand-picked based on your preferences.</p>
                <Link href="#" className="btn btn-secondary">See All Recommendations</Link>
            </div>
            <div className="recommendations-slider">
                <div className="rec-card animate-on-scroll" ref={addRef}>
                    <div className="rec-image" style={{backgroundImage: "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=1000&auto=format&fit=crop')"}}></div>
                    <div className="rec-content">
                        <h4>Private Island, Maldives</h4>
                        <span className="rec-detail">7 Days • Premium All-Inclusive</span>
                    </div>
                </div>
                 <div className="rec-card faded animate-on-scroll" ref={addRef} style={{transitionDelay: '0.1s'}}>
                    <div className="rec-image" style={{backgroundImage: "url('https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=1000&auto=format&fit=crop')"}}></div>
                    <div className="rec-content">
                        <h4>Safari Lodge, Kenya</h4>
                        <span className="rec-detail">5 Days • Luxury Safari</span>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}
