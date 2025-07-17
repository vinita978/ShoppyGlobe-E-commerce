import CartItem from "./CartItem";
import "./Cart.css";

function Cart({ cartItems, onRemoveItem, onQuantityChange }) {
  return (
    <section className="cart-section">
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? (
        <p className="empty-cart">Your cart is empty.</p>
      ) : (
        <ul className="cart-list">
          {cartItems.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onRemove={onRemoveItem}
              onQuantityChange={onQuantityChange}
            />
          ))}
        </ul>
      )}
    </section>
  );
}

export default Cart;
