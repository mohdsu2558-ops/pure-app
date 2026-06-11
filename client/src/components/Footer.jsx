import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-logo">
            pure
            <span className="tagline">beyond the bean</span>
          </div>
          <div className="footer-cols">
            <div className="footer-col">
              <h6>Site</h6>
              <Link to="/">Home</Link>
              <Link to="/shop">Shop</Link>
              <Link to="/about">About</Link>
              <Link to="/contact">Contact</Link>
            </div>
            <div className="footer-col">
              <h6>Visit</h6>
              <p>Made in Oman</p>
              <p>Muscat, Oman</p>
            </div>
            <div className="footer-col">
              <h6>Connect</h6>
              <a href="#">Instagram</a>
              <a href="#">WhatsApp</a>
              <a href="#">Email</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>&copy; 2026 Pure — Beyond the Bean. All rights reserved.</span>
          <span>Made in Oman 🇴🇲</span>
        </div>
      </div>
    </footer>
  );
}
