import { useState } from "react";
import useProducts from "./useProducts";
import "./ProductList.css";

function ProductList({ onAddToCart }) {
  const { products, loading } = useProducts();
  const [searchTerm, setSearchTerm] = useState("");
  const [filtered, setFiltered] = useState([]);

  // Handle search form submission
  function handleSearch(e) {
    e.preventDefault(); // Prevents page reload

    const results = products.filter((product) =>
      product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFiltered(results);
  }

  if (loading) return <p className="loading-text">Loading products...</p>;

  const productListToShow = filtered.length > 0 || searchTerm ? filtered : products;

  return (
    <div className="product-list-container">
      <form onSubmit={handleSearch} className="search-form">
        <input
          type="text"
          placeholder="Search by title or brand..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <button type="submit" className="search-btn">Search</button>
      </form>

      <div className="product-grid">
        {productListToShow.length > 0 ? (
          productListToShow.map((product) => (
            <div key={product.id} className="product-card">
              <img
                src={product.thumbnail}
                alt={product.title}
                className="product-image"
              />
              <h3 className="product-title">{product.title}</h3>
              <p className="product-brand">{product.brand}</p>
              <p className="product-price">${product.price}</p>
              <button
                className="add-to-cart-btn"
                onClick={() => onAddToCart(product)}
              >
                Add to Cart
              </button>
            </div>
          ))
        ) : (
          <p className="no-results">No products found.</p>
        )}
      </div>
    </div>
  );
}

export default ProductList;
