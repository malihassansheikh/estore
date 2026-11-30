import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { getProducts } from "../api/products";

function Products({ addToCart }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("search") || "";

  useEffect(() => {
    getProducts()
      .then(setProducts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return products;
    return products.filter((product) =>
      [product.name, product.category, product.description]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(query))
    );
  }, [products, search]);

  return (
    <>
      <section className="products-page-hero">
        <p className="hero-tag"><span className="tag-line"></span> THE NEXSTORE COLLECTION</p>
        <h1>Find your next<br /><span>favourite thing.</span></h1>
        <p>Good technology. Thoughtful essentials. Discover something made for you.</p>
        <div className="collection-meta"><span>CURATED FOR EVERYDAY</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section className="products-section products-page-section" id="products">
        <div className="section-heading">
          <div><p className="hero-tag">THE COLLECTION</p><h2>{search ? `Results for “${search}”` : "Explore all products"}</h2></div>
          <span>{filteredProducts.length} {filteredProducts.length === 1 ? "PRODUCT" : "PRODUCTS"}</span>
        </div>

        <form className="collection-search" onSubmit={(event) => event.preventDefault()}>
          <span>⌕</span>
          <input
            aria-label="Filter products"
            placeholder="Find something you love..."
            value={search}
            onChange={(event) => setSearchParams(event.target.value ? { search: event.target.value } : {})}
          />
          {search && <button type="button" onClick={() => setSearchParams({})}>Clear ×</button>}
        </form>

        {loading && <div className="status-message"><span className="loader"></span> Curating your collection...</div>}
        {error && <p className="status-message error-message">We couldn't load products right now: {error}</p>}
        {!loading && !error && filteredProducts.length === 0 && (
          <div className="no-products"><span>⌕</span><h3>No matches just yet.</h3><p>Try another search or explore the full collection.</p><button onClick={() => setSearchParams({})}>View all products</button></div>
        )}

        <div className="products-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} addToCart={addToCart} />
          ))}
        </div>
      </section>
    </>
  );
}

export default Products;
