import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Heart, ShoppingCart, X, ShoppingBag } from 'lucide-react';

export default function WishlistPage() {
  const { state, dispatch, toast } = useApp();
  const { wishlist, user } = state;
  const navigate = useNavigate();

  if (!user) { navigate('/login'); return null; }

  const remove = (item) => {
    dispatch({ type: 'TOGGLE_WISHLIST', payload: item });
    toast(`${item.name} removed from wishlist`, 'info');
  };

  const addToCart = (item) => {
    dispatch({ type: 'ADD_TO_CART', payload: item });
    toast(`${item.name} added to cart!`, 'success');
  };

  const moveAllToCart = () => {
    wishlist.forEach(item => dispatch({ type: 'ADD_TO_CART', payload: item }));
    toast('All wishlist items added to cart!', 'success');
  };

  if (wishlist.length === 0) {
    return (
      <div className="wishlist-page container" style={{ paddingTop: '120px', textAlign: 'center' }}>
        <div style={{ padding: '60px 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
          <span style={{ fontSize: '72px' }}>💝</span>
          <h2>Your Wishlist is Empty</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Save items you love to your wishlist and find them easily later.</p>
          <Link to="/products" className="btn btn-primary" id="wishlist-shop-btn"><ShoppingBag size={16} /> Browse Products</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="wishlist-page">
      <div className="container">
        <div style={{ paddingTop: '100px', marginBottom: '32px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <h1 className="section-title"><Heart size={28} style={{ verticalAlign: 'middle', marginRight: '12px', color: '#ff6584' }} />My Wishlist</h1>
            <p className="section-sub">{wishlist.length} item(s) saved</p>
          </div>
          <button className="btn btn-primary btn-sm" onClick={moveAllToCart} id="move-all-cart"><ShoppingCart size={14} /> Add All to Cart</button>
        </div>

        <div className="wishlist-grid">
          {wishlist.map(item => (
            <div key={item.id} className="wish-card card">
              <Link to={`/product/${item.id}`} className="wish-img-wrap">
                <img src={item.images[0]} alt={item.name} className="wish-img" />
                {item.discount > 0 && <span className="pc-discount">-{item.discount}%</span>}
              </Link>
              <div className="wish-body">
                <p className="wish-shop">{item.shop}</p>
                <Link to={`/product/${item.id}`} className="wish-name">{item.name}</Link>
                <div className="wish-price-row">
                  <span className="wish-price">₹{item.price}</span>
                  {item.originalPrice > item.price && <span className="wish-orig">₹{item.originalPrice}</span>}
                </div>
                <div className="wish-actions">
                  <button className="btn btn-primary btn-sm" style={{ flex: 1, justifyContent: 'center' }} onClick={() => addToCart(item)} id={`wish-cart-${item.id}`}>
                    <ShoppingCart size={14} /> Add to Cart
                  </button>
                  <button className="btn btn-ghost btn-icon btn-sm" onClick={() => remove(item)} id={`wish-remove-${item.id}`}>
                    <X size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .wishlist-page { padding-bottom: 40px; }
        .wishlist-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 20px; }
        .wish-card { overflow: hidden; }
        .wish-img-wrap { position: relative; display: block; aspect-ratio: 4/3; overflow: hidden; }
        .wish-img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.4s; }
        .wish-card:hover .wish-img { transform: scale(1.05); }
        .wish-body { padding: 16px; display: flex; flex-direction: column; gap: 6px; }
        .wish-shop { font-size: 11px; color: var(--primary-light); text-transform: uppercase; font-weight: 600; letter-spacing: 0.05em; }
        .wish-name { font-size: 15px; font-weight: 600; color: var(--text-primary); transition: color 0.2s; }
        .wish-name:hover { color: var(--primary-light); }
        .wish-price-row { display: flex; align-items: baseline; gap: 8px; margin-top: 4px; }
        .wish-price { font-size: 20px; font-weight: 800; font-family: 'Outfit'; }
        .wish-orig { font-size: 14px; color: var(--text-muted); text-decoration: line-through; }
        .wish-actions { display: flex; gap: 8px; margin-top: 8px; }
      `}</style>
    </div>
  );
}
