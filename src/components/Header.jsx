import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import "./Header.css"; 

function Header({ cartItems = [] }) {
  const itemCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="header">
      <div className="header-container">
        <h1 className="logo">
          <Link to="/ShoppyGlobe-E-commerce/">ShoppyGlobe</Link>
        </h1>

        <nav className="nav-links">
          <Link to="/ShoppyGlobe-E-commerce/">Home</Link>
          <Link to="/browse">Products List</Link>
          <Link to="/cart" className="cart-link">
            <ShoppingCart size={18} />
            <span>Cart</span>
            {itemCount > 0 && (
              <span className="cart-count">{itemCount}</span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
