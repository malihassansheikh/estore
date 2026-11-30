import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link to="/" className="logo footer-logo">
            <span className="logo-mark">N</span>
            <span className="logo-word">NEX<span>STORE</span><small>TECH FOR YOUR WORLD</small></span>
          </Link>
          <p className="footer-intro">
            Thoughtful technology. Everyday essentials. Discover products
            that make work, play and everything in between feel better.
          </p>
          <div className="footer-promise"><span>✦</span> Curated for your everyday</div>
        </div>

        <div className="footer-column">
          <h3>EXPLORE</h3>
          <Link to="/products">Shop All Products</Link>
          <Link to="/products?search=smartphone">Smartphones</Link>
          <Link to="/products?search=laptop">Laptops</Link>
          <Link to="/products?search=gaming">Gaming & Accessories</Link>
          <Link to="/#about">Our Story</Link>
        </div>

        <div className="footer-column">
          <h3>YOUR ORDER</h3>
          <Link to="/cart">Shopping Bag</Link>
          <Link to="/products">Continue Shopping</Link>
          <a href="#top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Back to Top ↑</a>
          <span className="footer-note">A simpler way to shop tech.</span>
        </div>

        <div className="footer-newsletter">
          <p className="footer-eyebrow">STAY IN THE LOOP</p>
          <h3>Good things, delivered.</h3>
          <p>Explore fresh arrivals, useful tech and the latest from NexStore.</p>
          <Link to="/products" className="footer-cta">Explore the collection <span>→</span></Link>
          <div className="footer-socials" aria-label="NexStore">
            <span>N</span><span>EST.</span><span>2026</span>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} NexStore. All rights reserved.</p>
        <p>Made with care for better everyday experiences.</p>
        <p className="site-credit">Guided by Sir Zeeshan Ali</p>
      </div>
    </footer>
  );
}

export default Footer;
