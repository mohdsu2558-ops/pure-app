import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Nav() {
  const location = useLocation();
  const { user, logout } = useAuth();
  const { itemCount, setIsOpen } = useCart();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="nav">
      <Link to="/" className="nav-logo">
        pure <span className="tagline">beyond the bean</span>
      </Link>
      <div className="nav-links">
        <Link to="/" className={isActive('/') ? 'active' : ''}>Home</Link>
        <Link to="/shop" className={isActive('/shop') ? 'active' : ''}>Shop</Link>
        <Link to="/about" className={isActive('/about') ? 'active' : ''}>About</Link>
        <Link to="/contact" className={isActive('/contact') ? 'active' : ''}>Contact</Link>

        {user?.role === 'admin' && (
          <Link to="/admin" className={location.pathname.startsWith('/admin') ? 'active' : ''}>Admin</Link>
        )}

        {user ? (
          <>
            <Link to="/account" className={isActive('/account') ? 'active' : ''}>
              {user.role === 'admin' ? 'My Account' : user.name.split(' ')[0]}
            </Link>
            <button className="linklike" onClick={logout}>Logout</button>
          </>
        ) : (
          <Link to="/login" className={isActive('/login') ? 'active' : ''}>Login</Link>
        )}

        <button className="linklike nav-cart" onClick={() => setIsOpen(true)} aria-label="Open cart">
          Cart
          {itemCount > 0 && <span className="nav-cart-badge">{itemCount}</span>}
        </button>
      </div>
    </nav>
  );
}
