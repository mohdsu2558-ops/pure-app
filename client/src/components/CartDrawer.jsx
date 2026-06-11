import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const CATEGORY_CLASS = { matcha: 'matcha', granola: 'granola', coffee: '' };

export default function CartDrawer() {
  const { items, isOpen, setIsOpen, updateQuantity, removeItem, total } = useCart();
  const navigate = useNavigate();

  const goCheckout = () => {
    setIsOpen(false);
    navigate('/checkout');
  };

  return (
    <>
      <div className={`cart-overlay ${isOpen ? 'open' : ''}`} onClick={() => setIsOpen(false)} />
      <aside className={`cart-drawer ${isOpen ? 'open' : ''}`} aria-hidden={!isOpen}>
        <div className="cart-header">
          <h3>Your Basket</h3>
          <button className="cart-close" onClick={() => setIsOpen(false)} aria-label="Close cart">&times;</button>
        </div>

        <div className="cart-items">
          {items.length === 0 ? (
            <div className="cart-empty">Your basket is empty.<br />Add some coffee, matcha, or granola to get started.</div>
          ) : (
            items.map(item => (
              <div className="cart-item" key={item.id}>
                <div className="cart-item-emoji">{item.image_emoji}</div>
                <div className="cart-item-info">
                  <h5>{item.name}</h5>
                  <div className="unit-price">{item.price.toFixed(3)} OMR each</div>
                </div>
                <div className="cart-item-controls">
                  <div className="qty-row" style={{ marginBottom: 0 }}>
                    <button className="qty-btn" onClick={() => updateQuantity(item.id, item.quantity - 1)} aria-label="Decrease quantity">−</button>
                    <span className="qty-value">{item.quantity}</span>
                    <button className="qty-btn" onClick={() => updateQuantity(item.id, item.quantity + 1)} aria-label="Increase quantity">+</button>
                  </div>
                  <button className="cart-item-remove" onClick={() => removeItem(item.id)}>Remove</button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="cart-footer">
          <div className="cart-total-row">
            <span>Total</span>
            <span className="amount">{total.toFixed(3)} OMR</span>
          </div>
          <button className="btn filled full" disabled={items.length === 0} onClick={goCheckout}>
            Checkout
          </button>
        </div>
      </aside>
    </>
  );
}
