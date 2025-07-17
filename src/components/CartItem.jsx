import "./CartItem.css";

function CartItem({ item, onRemove, onQuantityChange }) {
  const handleQuantityChange = (e) => {
    const qty = parseInt(e.target.value, 10);
    if (!isNaN(qty) && qty > 0) {
      onQuantityChange(item.id, qty);
    }
  };

  return (
    <li className="cart-item">
      <img src={item.thumbnail} alt={item.title} className="cart-img" />

      <div className="cart-info">
        <h3 className="cart-title">{item.title}</h3>
        <p className="cart-price">Price: ${item.price}</p>

        <div className="cart-controls">
          <div className="cart-qty-group">
            <label htmlFor={`qty-${item.id}`}>Qty:</label>
            <input
              id={`qty-${item.id}`}
              type="number"
              min="1"
              value={item.quantity}
              onChange={handleQuantityChange}
              className="cart-qty-input"
            />
          </div>

          <button
            className="cart-remove-btn"
            onClick={() => onRemove(item.id)}
          >
            Remove
          </button>
        </div>
      </div>
    </li>
  );
}

export default CartItem;
