import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <h4>Get the app</h4>
            <ul>
              <li><Link href="/">iOS</Link></li>
              <li><Link href="/">Android</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><Link href="/">About</Link></li>
              <li><Link href="/">Careers</Link></li>
              <li><Link href="/">Press</Link></li>
              <li><Link href="/">Blog</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Offerings</h4>
            <ul>
              <li><Link href="/">For You</Link></li>
              <li><Link href="/">For Business</Link></li>
              <li><Link href="/">For Providers</Link></li>
              <li><Link href="/">Our Plans</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Support</h4>
            <ul>
              <li><Link href="/">Help Center</Link></li>
              <li><Link href="/">Contact Us</Link></li>
              <li><Link href="/">Privacy Policy</Link></li>
              <li><Link href="/">Terms of Service</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="footer-brand-bottom">
            <span className="brand-dot"></span>
            <span>brandname</span>
          </div>
          <p>&copy; {new Date().getFullYear()} Brandname Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
