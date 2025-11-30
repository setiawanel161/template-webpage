'use client';

import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

export default function Categories() {
  const addRef = useIntersectionObserver();

  return (
    <section id="categories" className="section categories-section bg-ivory-light">
        <div className="container">
            <h2 className="section-title text-center">Travel by Category</h2>
            <div className="categories-wrapper">
                <div className="category-item animate-on-scroll" ref={addRef}>
                    <div className="category-icon">
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
                    </div>
                    <span>Luxury Retreats</span>
                </div>
                <div className="category-item animate-on-scroll" ref={addRef} style={{transitionDelay: '0.1s'}}>
                    <div className="category-icon">
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21h18M5 21V7l8-4 8 4v14M8 21v-4h8v4"></path></svg>
                    </div>
                    <span>Cultural Elites</span>
                </div>
                <div className="category-item animate-on-scroll" ref={addRef} style={{transitionDelay: '0.2s'}}>
                    <div className="category-icon">
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8h1a4 4 0 0 1 0 8h-1"></path><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path><line x1="6" y1="1" x2="6" y2="4"></line><line x1="10" y1="1" x2="10" y2="4"></line><line x1="14" y1="1" x2="14" y2="4"></line></svg>
                    </div>
                    <span>Fine Dining</span>
                </div>
                <div className="category-item animate-on-scroll" ref={addRef} style={{transitionDelay: '0.3s'}}>
                    <div className="category-icon">
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M8 14s1.5 2 4 2 4-2 4-2"></path><line x1="9" y1="9" x2="9.01" y2="9"></line><line x1="15" y1="9" x2="15.01" y2="9"></line></svg>
                    </div>
                    <span>Nature Escapes</span>
                </div>
                <div className="category-item animate-on-scroll" ref={addRef} style={{transitionDelay: '0.4s'}}>
                    <div className="category-icon">
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path><path d="M2 12h20"></path></svg>
                    </div>
                    <span>Private Cruises</span>
                </div>
            </div>
        </div>
    </section>
  )
}
