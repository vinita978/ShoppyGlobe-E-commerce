import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import ProductList from "./components/ProductList";
import ProductDetail from "./components/ProductDetail";
import Cart from "./components/Cart";
import NotFound from "./components/NotFound";

function App() {
  const [cartItems, setCartItems] = useState([]);

  function handleAddToCart(product) {
    setCartItems((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  }

  function handleRemoveItem(productId) {
    setCartItems((prevCart) => prevCart.filter((item) => item.id !== productId));
  }

  function handleQuantityChange(productId, newQty) {
    setCartItems((prevCart) =>
      prevCart.map((item) =>
        item.id === productId ? { ...item, quantity: newQty } : item
      )
    );
  }

  return (
   <Router>
  <Header cartItems={cartItems} />
  <Routes>
    <Route
      path="/ShoppyGlobe-E-commerce/"
      element={<ProductList onAddToCart={handleAddToCart} />}
    />
    <Route
      path="/browse"
      element={<ProductList onAddToCart={handleAddToCart} />}
    />
    <Route path="/products/:id" element={<ProductDetail />} />
    <Route
      path="/cart"
      element={
        <Cart
          cartItems={cartItems}
          onRemoveItem={handleRemoveItem}
          onQuantityChange={handleQuantityChange}
        />
      }
    />
    <Route path="*" element={<NotFound />} />
  </Routes>
</Router>

  );
}

export default App;
