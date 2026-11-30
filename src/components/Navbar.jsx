import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar({ cartCount }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const submitSearch = (event) => {
    event.preventDefault();
    const value = search.trim();
    if (!value) return;
    navigate(`/products?search=${encodeURIComponent(value)}`);
    setSearchOpen(false);
    setMenuOpen(false);
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <div className="announcement-bar">
        <span>THE NEXT LEVEL OF EVERYDAY TECHNOLOGY</span>
        <span className="announcement-right">Discover more. Experience better. <b>Shop NexStore →</b></span>
      </div>

      <header className="site-header">
        <div className="navbar">
          <Link to="/" className="logo" aria-label="NexStore home" onClick={closeMenu}>
            <span className="logo-mark">N</span>
            <span className="logo-word">NEX<span>STORE</span><small>TECH FOR YOUR WORLD</small></span>
          </Link>

          <button
            className="mobile-menu-toggle"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span></span><span></span><span></span>
          </button>

          <nav className={`nav-links ${menuOpen ? "nav-links-open" : ""}`}>
            <Link to="/" onClick={closeMenu}>Home</Link>
            <Link to="/products" onClick={closeMenu}>Shop All</Link>
            <Link to="/products?search=smartphone" onClick={closeMenu}>Smartphones</Link>
            <Link to="/products?search=laptop" onClick={closeMenu}>Laptops</Link>
            <Link to="/#about" onClick={closeMenu}>Our Story</Link>
          </nav>

          <div className="header-actions">
            <button
              className={`icon-action search-trigger ${searchOpen ? "active" : ""}`}
              aria-label="Search products"
              onClick={() => setSearchOpen((open) => !open)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></svg>
            </button>
            <Link to="/cart" className="cart-link" aria-label={`Shopping cart with ${cartCount} items`}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.6a2 2 0 0 0 1.9-1.4L22 8H6"/><circle cx="10" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg>
              <span className="cart-label">Bag</span>
              <span className="cart-count">{cartCount}</span>
            </Link>
          </div>
        </div>

        {searchOpen && (
          <form className="header-search" onSubmit={submitSearch}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></svg>
            <input
              autoFocus
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search smartphones, laptops, accessories..."
              aria-label="Search products"
            />
            <button type="submit">Search products</button>
          </form>
        )}
      </header>
    </>
  );
}

export default Navbar;
