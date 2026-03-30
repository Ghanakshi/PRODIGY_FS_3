import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ShoppingCart, Heart, Star, TrendingUp } from 'lucide-react';

export default function ProductCard({ product }) {
  const { state, dispatch, toast } = useApp();
  const inWishlist = state.wishlist.some(i => i.id === product.id);

  const addToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!state.user) { toast('Please login to add items to cart', 'error'); return; }
    dispatch({ type: 'ADD_TO_CART', payload: product });
    toast(`${product.name} added to cart!`, 'success');
  };

  const toggleWish = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!state.user) { toast('Please login to use wishlist', 'error'); return; }
    dispatch({ type: 'TOGGLE_WISHLIST', payload: product });
    toast(inWishlist ? 'Removed from wishlist' : 'Added to wishlist!', inWishlist ? 'info' : 'success');
  };

  return (
    <Link to={`/product/${product.id}`} className="product-card" id={`product-card-${product.id}`}>
      <div className="pc-image-wrap">
        <img src={product.images[0]} alt={product.name} className="pc-image" loading="lazy" />
        {product.discount > 0 && <span className="pc-discount">-{product.discount}%</span>}
        {product.isNew && <span className="pc-new">NEW</span>}
        <button className={`pc-wish${inWishlist ? ' active' : ''}`} onClick={toggleWish} aria-label="Toggle wishlist" id={`wish-btn-${product.id}`}>
          <Heart size={16} fill={inWishlist ? '#ff6584' : 'none'} />
        </button>
        <div className="pc-overlay">
          <button className="btn btn-primary btn-sm pc-add-btn" onClick={addToCart} id={`add-cart-btn-${product.id}`}>
            <ShoppingCart size={14} /> Add to Cart
          </button>
        </div>
      </div>
      <div className="pc-body">
        <p className="pc-shop">{product.shop}</p>
        <h3 className="pc-name">{product.name}</h3>
        <div className="pc-rating">
          <div className="stars">
            {[1,2,3,4,5].map(s => (
              <Star key={s} size={13} fill={s <= Math.round(product.rating) ? '#fbbf24' : 'none'} color={s <= Math.round(product.rating) ? '#fbbf24' : '#6b6d7d'} />
            ))}
          </div>
          <span className="pc-rating-text">{product.rating}</span>
          <span className="pc-review-count">({product.reviewCount})</span>
        </div>
        <div className="pc-price-row">
          <span className="pc-price">₹{product.price}</span>
          {product.originalPrice > product.price && <span className="pc-orig">₹{product.originalPrice}</span>}
        </div>
        {product.stock < 20 && product.stock > 0 && <p className="pc-low-stock"><TrendingUp size={12} /> Only {product.stock} left!</p>}
        {product.stock === 0 && <p className="pc-out-stock">Out of Stock</p>}
      </div>

      <style>{`
        .product-card {
          display: flex;
          flex-direction: column;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          overflow: hidden;
          transition: var(--transition);
          animation: fadeIn 0.4s ease;
        }
        .product-card:hover {
          border-color: var(--border-hover);
          transform: translateY(-6px);
          box-shadow: var(--shadow-glow);
        }
        .pc-image-wrap {
          position: relative;
          aspect-ratio: 1;
          overflow: hidden;
          background: var(--bg-card-2);
        }
        .pc-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        .product-card:hover .pc-image { transform: scale(1.08); }
        .pc-discount {
          position: absolute;
          top: 12px; left: 12px;
          background: linear-gradient(135deg, #ff6584, #c0392b);
          color: #fff;
          font-size: 11px;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: 100px;
          letter-spacing: 0.03em;
        }
        .pc-new {
          position: absolute;
          top: 12px; left: 12px;
          background: linear-gradient(135deg, var(--accent), #38b2ac);
          color: #0d0e14;
          font-size: 11px;
          font-weight: 700;
          padding: 4px 10px;
          border-radius: 100px;
        }
        .pc-discount + .pc-new, .pc-new + .pc-discount { top: 42px; }
        .pc-wish {
          position: absolute;
          top: 12px; right: 12px;
          width: 36px; height: 36px;
          border-radius: 50%;
          background: rgba(13,14,20,0.7);
          border: 1px solid rgba(255,255,255,0.1);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: var(--transition);
          backdrop-filter: blur(8px);
        }
        .pc-wish:hover { background: rgba(255,101,132,0.3); transform: scale(1.1); }
        .pc-wish.active { background: rgba(255,101,132,0.3); border-color: rgba(255,101,132,0.5); }
        .pc-overlay {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          padding: 16px;
          background: linear-gradient(transparent, rgba(0,0,0,0.7));
          display: flex;
          justify-content: center;
          opacity: 0;
          transform: translateY(10px);
          transition: all 0.3s ease;
        }
        .product-card:hover .pc-overlay { opacity: 1; transform: translateY(0); }
        .pc-add-btn { width: 100%; justify-content: center; }
        .pc-body { padding: 16px; display: flex; flex-direction: column; gap: 6px; flex: 1; }
        .pc-shop { font-size: 11px; color: var(--primary-light); text-transform: uppercase; letter-spacing: 0.06em; font-weight: 600; }
        .pc-name { font-size: 15px; font-weight: 600; color: var(--text-primary); line-height: 1.4; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
        .pc-rating { display: flex; align-items: center; gap: 6px; margin-top: 2px; }
        .pc-rating-text { font-size: 13px; font-weight: 600; color: var(--star-color); }
        .pc-review-count { font-size: 12px; color: var(--text-muted); }
        .pc-price-row { display: flex; align-items: baseline; gap: 8px; margin-top: 4px; }
        .pc-price { font-size: 20px; font-weight: 800; font-family: 'Outfit', sans-serif; color: var(--text-primary); }
        .pc-orig { font-size: 14px; color: var(--text-muted); text-decoration: line-through; }
        .pc-low-stock { display: flex; align-items: center; gap: 4px; font-size: 12px; color: var(--accent-orange); font-weight: 600; margin-top: 4px; }
        .pc-out-stock { font-size: 12px; color: var(--secondary); font-weight: 600; margin-top: 4px; }
      `}</style>
    </Link>
  );
}
