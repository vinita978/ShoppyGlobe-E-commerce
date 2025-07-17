import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "./ProductDetail.css"; // Optional CSS for styling

function ProductDetail() {
  const { id } = useParams(); // Get product ID from route
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await fetch(`https://dummyjson.com/products/${id}`);
        if (!res.ok) {
          throw new Error("Failed to fetch product");
        }
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [id]);

  if (loading) return <p>Loading product details...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="product-detail-container">
      <img src={product.thumbnail} alt={product.title} className="product-detail-img" />
      <div className="product-detail-info">
        <h2>{product.title}</h2>
        <p><strong>Brand:</strong> {product.brand}</p>
        <p>{product.description}</p>
        <p><strong>Price:</strong> ${product.price}</p>
        <Link to="/" className="back-link">← Back to Products</Link>
      </div>
    </div>
  );
}

export default ProductDetail;
