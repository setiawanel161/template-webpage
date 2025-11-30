'use client';

import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

export default function Destinations() {
  const addRef = useIntersectionObserver();

  return (
    <section id="destinations" className="section destinations-section">
        <div className="container">
            <h2 className="section-title">Curated Destinations</h2>
            <div className="destinations-grid">
                {/* Card 1 */}
                <article className="destination-card animate-on-scroll" ref={addRef}>
                    <div className="card-image" style={{backgroundImage: "url('https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?q=80&w=1000&auto=format&fit=crop')"}}></div>
                    <div className="card-content">
                        <h3>Santorini, Greece</h3>
                        <p>Cliffside elegance overlooking the Aegean Sea.</p>
                        <button className="btn-text">View Details</button>
                    </div>
                </article>
                {/* Card 2 */}
                <article className="destination-card animate-on-scroll" ref={addRef} style={{transitionDelay: '0.1s'}}>
                    <div className="card-image" style={{backgroundImage: "url('https://images.unsplash.com/photo-1548574505-5e239809ee19?q=80&w=1000&auto=format&fit=crop')"}}></div>
                    <div className="card-content">
                        <h3>Kyoto, Japan</h3>
                        <p>Timeless tradition meets serene modern luxury.</p>
                        <button className="btn-text">View Details</button>
                    </div>
                </article>
                {/* Card 3 */}
                <article className="destination-card animate-on-scroll" ref={addRef} style={{transitionDelay: '0.2s'}}>
                    <div className="card-image" style={{backgroundImage: "url('https://images.unsplash.com/photo-1533587851505-d119e13fa0d7?q=80&w=1000&auto=format&fit=crop')"}}></div>
                    <div className="card-content">
                        <h3>Amalfi Coast, Italy</h3>
                        <p>A masterpiece of landscape and vertical towns.</p>
                        <button className="btn-text">View Details</button>
                    </div>
                </article>
            </div>
        </div>
    </section>
  )
}
