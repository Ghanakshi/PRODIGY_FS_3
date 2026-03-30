import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import {
  ShoppingCart, Heart, Search, Menu, X, User, LogOut,
  Package, LayoutDashboard, ChevronDown, Bell, Home, Grid,
} from 'lucide-react';

export default function Navbar() {
  const { state, dispatch, toast } = useApp();
  const { cart, user, wishlist } = state;
  const [menuOpen, setMenuOpen] = useState(false);
  const [userDropdown, setUserDropdown] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQ, setSearchQ] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const dropRef = useRef();
  const searchRef = useRef();

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setUserDropdown(false);
    setSearchOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handler = (e) => {
      if (dropRef.current && !dropRef.current.contains(e.target)) setUserDropdown(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQ.trim()) {
      navigate(`/products?q=${encodeURIComponent(searchQ.trim())}`);
      setSearchOpen(false);
      setSearchQ('');
    }
  };

  const handleLogout = () => {
    dispatch({ type: 'LOGOUT' });
    toast('Logged out successfully', 'info');
    navigate('/');
  };

  const navLinks = [
    { to: '/', label: 'Home', icon: <Home size={15} /> },
    { to: '/products', label: 'Shop', icon: <Grid size={15} /> },
    { to: '/orders', label: 'Orders', icon: <Package size={15} /> },
    { to: '/support', label: 'Support', icon: <Bell size={15} /> },
  ];

  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <div className="container navbar-inner">
          {/* Logo */}
          <Link to="/" className="navbar-logo" id="nav-logo">
            <span className="logo-icon">🛍️</span>
            <span className="logo-text">LocalMart</span>
          </Link>

          {/* Desktop Nav */}
          <ul className="navbar-links">
            {navLinks.map(link => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className={`nav-link${location.pathname === link.to ? ' active' : ''}`}
                  id={`nav-${link.label.toLowerCase()}`}
                >
                  {link.icon} {link.label}
                </Link>
              </li>
            ))}
            {user?.isAdmin && (
              <li>
                <Link to="/admin" className={`nav-link${location.pathname === '/admin' ? ' active' : ''}`} id="nav-admin">
                  <LayoutDashboard size={15} /> Admin
                </Link>
              </li>
            )}
          </ul>

          {/* Actions */}
          <div className="navbar-actions">
            {/* Search */}
            <button className="btn btn-ghost btn-icon" id="nav-search-btn" onClick={() => setSearchOpen(s => !s)}>
              <Search size={20} />
            </button>

            {/* Wishlist */}
            <Link to="/wishlist" className="btn btn-ghost btn-icon nav-icon-badge-wrap" id="nav-wishlist-btn">
              <Heart size={20} />
              {wishlist.length > 0 && <span className="nav-badge">{wishlist.length}</span>}
            </Link>

            {/* Cart */}
            <Link to="/cart" className="btn btn-ghost btn-icon nav-icon-badge-wrap" id="nav-cart-btn">
              <ShoppingCart size={20} />
              {cartCount > 0 && <span className="nav-badge">{cartCount}</span>}
            </Link>

            {/* User */}
            {user ? (
              <div className="user-dropdown-wrap" ref={dropRef}>
                <button
                  className="user-avatar-btn"
                  id="nav-user-btn"
                  onClick={() => setUserDropdown(d => !d)}
                >
                  <span className="user-avatar-initials">
                    {user.name?.charAt(0).toUpperCase()}
                  </span>
                  <ChevronDown size={14} style={{ transition: 'transform 0.2s', transform: userDropdown ? 'rotate(180deg)' : 'none' }} />
                </button>
                {userDropdown && (
                  <div className="user-dropdown">
                    <div className="dropdown-header">
                      <p className="dropdown-name">{user.name}</p>
                      <p className="dropdown-email">{user.email}</p>
                    </div>
                    <div className="divider" style={{ margin: '8px 0' }} />
                    <Link to="/profile" className="dropdown-item" id="dd-profile"><User size={15} /> My Profile</Link>
                    <Link to="/orders" className="dropdown-item" id="dd-orders"><Package size={15} /> My Orders</Link>
                    <Link to="/wishlist" className="dropdown-item" id="dd-wishlist"><Heart size={15} /> Wishlist</Link>
                    {user.isAdmin && <Link to="/admin" className="dropdown-item" id="dd-admin"><LayoutDashboard size={15} /> Admin Panel</Link>}
                    <div className="divider" style={{ margin: '8px 0' }} />
                    <button className="dropdown-item danger" id="dd-logout" onClick={handleLogout}><LogOut size={15} /> Logout</button>
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login" className="btn btn-primary btn-sm" id="nav-login-btn">
                <User size={16} /> Login
              </Link>
            )}

            {/* Mobile hamburger */}
            <button className="btn btn-ghost btn-icon mobile-menu-btn" id="nav-menu-btn" onClick={() => setMenuOpen(m => !m)}>
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="mobile-menu">
            {navLinks.map(link => (
              <Link key={link.to} to={link.to} className="mobile-link" id={`mobile-${link.label.toLowerCase()}`}>
                {link.icon} {link.label}
              </Link>
            ))}
            {user?.isAdmin && (
              <Link to="/admin" className="mobile-link" id="mobile-admin"><LayoutDashboard size={15} /> Admin Panel</Link>
            )}
            {!user && (
              <Link to="/login" className="mobile-link" id="mobile-login"><User size={15} /> Login / Register</Link>
            )}
          </div>
        )}
      </nav>

      {/* Search Overlay */}
      {searchOpen && (
        <div className="search-overlay" onClick={() => setSearchOpen(false)}>
          <div className="search-box" onClick={e => e.stopPropagation()}>
            <form onSubmit={handleSearch} className="search-form">
              <Search size={20} className="search-icon-inner" />
              <input
                ref={searchRef}
                autoFocus
                type="text"
                className="search-input"
                placeholder="Search for products, categories, shops..."
                value={searchQ}
                onChange={e => setSearchQ(e.target.value)}
                id="search-input"
              />
              <button type="submit" className="btn btn-primary btn-sm" id="search-submit-btn">Search</button>
              <button type="button" className="btn btn-ghost btn-icon" onClick={() => setSearchOpen(false)} id="search-close-btn"><X size={18} /></button>
            </form>
          </div>
        </div>
      )}

      <style>{`
        .navbar {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 800;
          transition: all 0.3s;
          padding: 10px 0;
        }
        .navbar.scrolled {
          background: rgba(13,14,20,0.95);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid var(--border);
          padding: 6px 0;
          box-shadow: 0 4px 30px rgba(0,0,0,0.4);
        }
        .navbar-inner {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        .navbar-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          font-family: 'Outfit', sans-serif;
          font-weight: 800;
          font-size: 22px;
          color: var(--text-primary);
          flex-shrink: 0;
        }
        .logo-icon { font-size: 24px; }
        .logo-text { background: linear-gradient(135deg, var(--primary-light), var(--secondary)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        .navbar-links {
          display: flex;
          align-items: center;
          gap: 4px;
          list-style: none;
          margin-left: 24px;
          flex: 1;
        }
        .nav-link {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 14px;
          border-radius: var(--radius-sm);
          font-size: 14px;
          font-weight: 500;
          color: var(--text-secondary);
          transition: var(--transition);
        }
        .nav-link:hover, .nav-link.active {
          color: var(--text-primary);
          background: var(--bg-glass);
        }
        .nav-link.active { color: var(--primary-light); background: rgba(108,99,255,0.1); }
        .navbar-actions {
          display: flex;
          align-items: center;
          gap: 4px;
          margin-left: auto;
        }
        .nav-icon-badge-wrap { position: relative; }
        .nav-badge {
          position: absolute;
          top: 2px; right: 2px;
          background: var(--secondary);
          color: #fff;
          font-size: 10px;
          font-weight: 700;
          min-width: 16px;
          height: 16px;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0 3px;
          border: 2px solid var(--bg-dark);
        }
        .user-dropdown-wrap { position: relative; }
        .user-avatar-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          background: rgba(108,99,255,0.15);
          border: 1px solid rgba(108,99,255,0.3);
          border-radius: 100px;
          padding: 6px 14px 6px 6px;
          cursor: pointer;
          color: var(--text-primary);
          transition: var(--transition);
        }
        .user-avatar-btn:hover { background: rgba(108,99,255,0.25); }
        .user-avatar-initials {
          width: 28px; height: 28px;
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 13px;
          font-weight: 700;
          color: #fff;
        }
        .user-dropdown {
          position: absolute;
          top: calc(100% + 10px);
          right: 0;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          width: 220px;
          padding: 12px;
          animation: scaleIn 0.2s ease;
          box-shadow: var(--shadow-card);
          z-index: 900;
        }
        .dropdown-header { padding: 4px 8px; }
        .dropdown-name { font-weight: 600; font-size: 14px; }
        .dropdown-email { font-size: 12px; color: var(--text-muted); margin-top: 2px; }
        .dropdown-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 12px;
          border-radius: var(--radius-sm);
          font-size: 14px;
          font-weight: 500;
          color: var(--text-secondary);
          cursor: pointer;
          width: 100%;
          background: none;
          transition: var(--transition);
        }
        .dropdown-item:hover { color: var(--text-primary); background: var(--bg-glass); }
        .dropdown-item.danger:hover { color: var(--secondary); background: rgba(255,101,132,0.1); }
        .mobile-menu-btn { display: none; }
        .mobile-menu {
          display: none;
          flex-direction: column;
          padding: 16px 24px 20px;
          gap: 4px;
          background: var(--bg-card);
          border-top: 1px solid var(--border);
        }
        .mobile-link {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 12px 16px;
          border-radius: var(--radius-sm);
          font-size: 15px;
          font-weight: 500;
          color: var(--text-secondary);
          transition: var(--transition);
        }
        .mobile-link:hover { color: var(--text-primary); background: var(--bg-glass); }
        .search-overlay {
          position: fixed;
          inset: 0;
          z-index: 850;
          background: rgba(0,0,0,0.6);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: flex-start;
          justify-content: center;
          padding-top: 100px;
          animation: fadeIn 0.2s ease;
        }
        .search-box {
          width: 100%;
          max-width: 680px;
          padding: 0 24px;
          animation: scaleIn 0.2s ease;
        }
        .search-form {
          display: flex;
          align-items: center;
          gap: 12px;
          background: var(--bg-card);
          border: 1px solid var(--primary);
          border-radius: var(--radius);
          padding: 12px 16px;
          box-shadow: var(--shadow-glow);
        }
        .search-icon-inner { color: var(--text-muted); flex-shrink: 0; }
        .search-input {
          flex: 1;
          background: none;
          color: var(--text-primary);
          font-size: 16px;
        }
        .search-input::placeholder { color: var(--text-muted); }
        @media (max-width: 768px) {
          .navbar-links { display: none; }
          .mobile-menu-btn { display: flex; }
          .mobile-menu { display: flex; }
        }
      `}</style>
    </>
  );
}
