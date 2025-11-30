import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="main-footer">
        <div className="container footer-grid">
            <div className="footer-col">
                <h5>About LuxeVoyage</h5>
                <ul className="footer-links">
                    <li><Link href="#">Our Story</Link></li>
                    <li><Link href="#">Careers</Link></li>
                    <li><Link href="#">Press</Link></li>
                </ul>
            </div>
            <div className="footer-col">
                <h5>Support</h5>
                <ul className="footer-links">
                    <li><Link href="#">Concierge</Link></li>
                    <li><Link href="#">Contact Us</Link></li>
                    <li><Link href="#">Privacy Policy</Link></li>
                </ul>
            </div>
            <div className="footer-col">
                <h5>Follow Us</h5>
                <div className="social-links">
                    <Link href="#">Instagram</Link>
                    <Link href="#">Twitter</Link>
                    <Link href="#">LinkedIn</Link>
                </div>
            </div>
        </div>
        <div className="footer-bottom container">
            <div className="footer-divider"></div>
            <p>&copy; 2024 LuxeVoyage. All rights reserved.</p>
        </div>
    </footer>
  )
}
