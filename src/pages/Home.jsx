import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProducts } from "../api/products";

function Home() {
  const [featuredProduct, setFeaturedProduct] = useState(null);

  useEffect(() => {
    getProducts()
      .then((products) => setFeaturedProduct(products[0] || null))
      .catch((error) => console.error("Featured product could not be loaded:", error));
  }, []);

  return (
    <>
      <section className="hero">
        <div className="hero-orbit hero-orbit-one"></div>
        <div className="hero-orbit hero-orbit-two"></div>
        <div className="hero-content">
          <p className="hero-tag"><span className="tag-line"></span> THE NEXSTORE EDIT</p>
          <h1>Technology that<br />moves <span>you forward.</span></h1>
          <p className="hero-description">
            Discover thoughtfully selected tech, everyday essentials and
            products that make every moment work a little better.
          </p>
          <div className="hero-actions">
            <Link to="/products" className="hero-btn">Explore the collection <span>→</span></Link>
            <Link to="/#about" className="hero-secondary">Discover NexStore <span>↗</span></Link>
          </div>
          <div className="hero-proof">
            <span className="proof-stars">★★★★★</span>
            <span>Better finds. Smarter everyday.</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-glow"></div>
          <div className="visual-label visual-label-top">THE EVERYDAY UPGRADE <span>✦</span></div>
          {featuredProduct ? (
            <Link to={`/product/${featuredProduct.id}`} className="hero-product-frame">
              <img src={featuredProduct.image} alt={featuredProduct.name} />
              <div className="hero-product-caption">
                <div><span>FEATURED FIND</span><strong>{featuredProduct.name}</strong></div>
                <span className="hero-product-arrow">↗</span>
              </div>
            </Link>
          ) : (
            <div className="hero-product-placeholder"><span>N</span><p>Discover something extraordinary.</p></div>
          )}
          <div className="visual-label visual-label-bottom"><span>01 / CURATED COLLECTION</span><span>NEXSTORE®</span></div>
          <div className="floating-stamp">GOOD<br />TECH<br /><b>ONLY.</b></div>
        </div>
      </section>

      <section className="benefit-strip">
        <div className="benefit-item"><span className="benefit-icon">✦</span><div><strong>Curated selection</strong><small>Products worth discovering</small></div></div>
        <div className="benefit-item"><span className="benefit-icon">↗</span><div><strong>Easy to explore</strong><small>A smoother shopping journey</small></div></div>
        <div className="benefit-item"><span className="benefit-icon">◇</span><div><strong>Made for everyday</strong><small>Tech for work, play and more</small></div></div>
      </section>

      <section className="home-discover">
        <div className="discover-copy">
          <p className="hero-tag">A BETTER WAY TO DISCOVER</p>
          <h2>Find the things<br />that <span>fit your world.</span></h2>
          <p>From everyday essentials to your next favourite piece of tech, your next great find is only a click away.</p>
          <Link to="/products" className="text-link">Shop all products <span>→</span></Link>
        </div>
        <div className="discover-panel">
          <div className="discover-panel-top"><span>THE NEXSTORE EXPERIENCE</span><span>EST. 2026</span></div>
          <div className="discover-monogram">N<span>.</span></div>
          <div className="discover-panel-bottom"><strong>Thoughtful tech. Better everyday.</strong><span>SCROLL TO EXPLORE ↓</span></div>
        </div>
      </section>

      <section className="about-section" id="about">
        <p className="hero-tag">A LITTLE ABOUT US</p>
        <h2>Not just more products.<br /><span>Better discoveries.</span></h2>
        <p>NexStore brings technology and everyday essentials together in one simple shopping experience. Explore at your pace, find what feels right, and make your everyday a little better.</p>
        <Link to="/products" className="about-link">Meet your next favourite <span>→</span></Link>
        <div className="about-decoration">NEXSTORE®</div>
      </section>
    </>
  );
}

export default Home;
