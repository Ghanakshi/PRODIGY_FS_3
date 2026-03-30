import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="container footer-inner">
          {/* Brand */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span className="logo-emoji">🛍️</span>
              <span className="footer-logo-text">LocalMart</span>
            </Link>
            <p className="footer-tagline">
              Empowering local businesses. Supporting communities. Delivering joy — one product at a time.
            </p>
            <div className="footer-socials">
              <a href="#" className="social-icon" id="footer-fb" aria-label="Facebook">FB</a>
              <a href="#" className="social-icon" id="footer-ig" aria-label="Instagram">IG</a>
              <a href="#" className="social-icon" id="footer-tw" aria-label="Twitter">TW</a>
            </div>
            <div className="footer-contact">
              <span><Mail size={14}/> support@localmart.in</span>
              <span><Phone size={14}/> +91 98765 43210</span>
              <span><MapPin size={14}/> Bengaluru, India</span>
            </div>
          </div>

          {/* Links */}
          <div className="footer-links-group">
            <h4>Quick Links</h4>
            <Link to="/" id="footer-home">Home</Link>
            <Link to="/products" id="footer-shop">Shop</Link>
            <Link to="/cart" id="footer-cart">Cart</Link>
            <Link to="/orders" id="footer-orders">My Orders</Link>
            <Link to="/support" id="footer-support">Support</Link>
          </div>
          <div className="footer-links-group">
            <h4>Categories</h4>
            <Link to="/products?cat=food">Food & Beverages</Link>
            <Link to="/products?cat=crafts">Handmade Crafts</Link>
            <Link to="/products?cat=fashion">Fashion</Link>
            <Link to="/products?cat=home">Home & Living</Link>
            <Link to="/products?cat=wellness">Wellness</Link>
          </div>
          <div className="footer-links-group">
            <h4>Help & Policies</h4>
            <Link to="/support">FAQ</Link>
            <Link to="/support">Return Policy</Link>
            <Link to="/support">Shipping Info</Link>
            <Link to="/support">Privacy Policy</Link>
            <Link to="/support">Terms of Service</Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="footer-bottom">
          <div className="container">
            <p>© {new Date().getFullYear()} LocalMart. Made with <Heart size={13} style={{display:'inline',color:'#ff6584'}}/> for local businesses.</p>
            <p className="footer-bottom-right">All rights reserved.</p>
          </div>
        </div>
      </footer>

      <style>{`
        .footer {
          background: var(--bg-card);
          border-top: 1px solid var(--border);
          margin-top: 80px;
        }
        .footer-inner {
          display: grid;
          grid-template-columns: 1.8fr 1fr 1fr 1fr;
          gap: 48px;
          padding: 64px 24px 48px;
        }
        .footer-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          font-family: 'Outfit', sans-serif;
          font-weight: 800;
          font-size: 22px;
          margin-bottom: 16px;
        }
        .logo-emoji { font-size: 24px; }
        .footer-logo-text { background: linear-gradient(135deg, var(--primary-light), var(--secondary)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        .footer-tagline { color: var(--text-secondary); font-size: 14px; line-height: 1.7; margin-bottom: 20px; max-width: 280px; }
        .footer-socials { display: flex; gap: 10px; margin-bottom: 20px; }
        .social-icon {
          width: 38px; height: 38px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--bg-glass);
          border: 1px solid var(--border);
          border-radius: 10px;
          color: var(--text-secondary);
          transition: var(--transition);
        }
        .social-icon:hover { color: var(--primary-light); border-color: var(--primary); transform: translateY(-2px); }
        .footer-contact { display: flex; flex-direction: column; gap: 8px; }
        .footer-contact span { display: flex; align-items: center; gap: 8px; font-size: 13px; color: var(--text-secondary); }
        .footer-links-group { display: flex; flex-direction: column; gap: 12px; }
        .footer-links-group h4 { font-size: 14px; font-weight: 700; color: var(--text-primary); text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 6px; }
        .footer-links-group a { font-size: 14px; color: var(--text-secondary); transition: color 0.2s; }
        .footer-links-group a:hover { color: var(--primary-light); }
        .footer-bottom {
          border-top: 1px solid var(--border);
          padding: 20px 0;
        }
        .footer-bottom .container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 13px;
          color: var(--text-muted);
        }
        @media (max-width: 900px) {
          .footer-inner { grid-template-columns: 1fr 1fr; gap: 32px; }
        }
        @media (max-width: 600px) {
          .footer-inner { grid-template-columns: 1fr; gap: 24px; }
          .footer-bottom .container { flex-direction: column; gap: 8px; text-align: center; }
        }
      `}</style>
    </>
  );
}
