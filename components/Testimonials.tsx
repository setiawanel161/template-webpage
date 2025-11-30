'use client';

import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

export default function Testimonials() {
  const addRef = useIntersectionObserver();

  return (
    <section className="section testimonials-section bg-ivory-light">
        <div className="container">
            <h2 className="section-title text-center">Guest Experiences</h2>
            <div className="testimonials-grid">
                <div className="testimonial-card animate-on-scroll" ref={addRef}>
                    <div className="user-avatar" style={{backgroundColor: "#d4c4a8"}}>EJ</div>
                    <div className="testimonial-content">
                        <h4>Eleanor James</h4>
                        <div className="rating">★★★★★</div>
                        <p className="review-text">&quot;An absolute dream. Every detail was taken care of, allowing us to simply exist in the moment.&quot;</p>
                    </div>
                </div>
                <div className="gold-divider-vertical"></div>
                <div className="testimonial-card animate-on-scroll" ref={addRef} style={{transitionDelay: '0.1s'}}>
                    <div className="user-avatar" style={{backgroundColor: "#a8b8d4"}}>MR</div>
                    <div className="testimonial-content">
                        <h4>Marcus Reed</h4>
                        <div className="rating">★★★★★</div>
                        <p className="review-text">&quot;The curation was impeccable. We discovered places we would never have found on our own.&quot;</p>
                    </div>
                </div>
                <div className="gold-divider-vertical"></div>
                <div className="testimonial-card animate-on-scroll" ref={addRef} style={{transitionDelay: '0.2s'}}>
                    <div className="user-avatar" style={{backgroundColor: "#d4a8a8"}}>SL</div>
                    <div className="testimonial-content">
                        <h4>Sarah Liu</h4>
                        <div className="rating">★★★★★</div>
                        <p className="review-text">&quot;Futuristic efficiency met with old-world charm. The booking process was seamless.&quot;</p>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}
