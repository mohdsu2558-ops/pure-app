import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { api } from '../api';

export default function Checkout() {
  const { items, total, clearCart } = useCart();
  const { user, token } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(null);
  const [loading, setLoading] = useState(false);

  if (items.length === 0 && !success) {
    return (
      <div className="section">
        <div className="container center" style={{ textAlign: 'center' }}>
          <h1 className="page-title">Your basket is empty</h1>
          <p className="page-lead center">Add a few things from the shop before checking out.</p>
          <div className="hero-cta">
            <Link to="/shop" className="btn filled">Go to Shop</Link>
          </div>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const payload = {
        customer_name: name,
        customer_phone: phone,
        customer_location: location,
        items: items.map(i => ({ product_id: i.id, quantity: i.quantity })),
      };
      const { order } = await api.placeOrder(payload, token);
      setSuccess(order);
      clearCart();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="section">
        <div className="container" style={{ textAlign: 'center' }}>
          <div className="eyebrow" style={{ display: 'flex', justifyContent: 'center' }}>Order Received</div>
          <h1 className="page-title">Thank you, <span className="accent">{name.split(' ')[0]}</span>!</h1>
          <p className="page-lead center">
            Your order #{success.id} for {success.total.toFixed(3)} OMR has been received.
            We'll contact you on {phone} to confirm delivery details.
          </p>
          <div className="hero-arabic" style={{ marginTop: 20 }}>شكراً لاختيارك pure</div>
          <div className="hero-cta">
            <Link to="/shop" className="btn filled">Continue Shopping</Link>
            {user && <Link to="/account" className="btn">View My Orders</Link>}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="section">
      <div className="container">
        <header className="page-header" style={{ paddingTop: 0 }}>
          <div className="eyebrow" style={{ display: 'flex', justifyContent: 'center' }}>Checkout</div>
          <h1 className="page-title">Almost <span className="accent">there</span></h1>
          <p className="page-lead center">Confirm your delivery details — payment is currently arranged on delivery, with online payment coming soon.</p>
        </header>

        <div className="form-wrap">
          <div style={{ background: 'var(--oxblood-light)', borderRadius: 12, padding: '20px 24px', marginBottom: 28 }}>
            <h4 style={{ fontFamily: 'var(--display)', fontWeight: 400, marginBottom: 12 }}>Order Summary</h4>
            {items.map(i => (
              <div key={i.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, marginBottom: 6, color: 'rgba(243,236,225,0.75)' }}>
                <span>{i.image_emoji} {i.name} &times; {i.quantity}</span>
                <span>{(i.price * i.quantity).toFixed(3)} OMR</span>
              </div>
            ))}
            <div className="cart-total-row" style={{ marginTop: 14, marginBottom: 0 }}>
              <span>Total</span>
              <span className="amount">{total.toFixed(3)} OMR</span>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <label htmlFor="name">Full Name</label>
              <input id="name" required value={name} onChange={e => setName(e.target.value)} />
            </div>
            <div className="form-row">
              <label htmlFor="phone">Phone Number</label>
              <input id="phone" type="tel" required value={phone} onChange={e => setPhone(e.target.value)} />
            </div>
            <div className="form-row">
              <label htmlFor="location">Delivery Location</label>
              <textarea id="location" required value={location} onChange={e => setLocation(e.target.value)} placeholder="Area, street, building, landmarks" />
            </div>

            {error && <div className="form-msg error">{error}</div>}

            <button type="submit" className="btn filled full" disabled={loading}>
              {loading ? 'Placing order…' : `Place Order — ${total.toFixed(3)} OMR`}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
