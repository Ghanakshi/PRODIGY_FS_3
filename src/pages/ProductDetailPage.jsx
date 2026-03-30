import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import {
  ShoppingCart, Heart, Star, ChevronRight, Minus, Plus,
  Truck, RotateCcw, Shield, Share2, ArrowLeft,
} from 'lucide-react';

export default function ProductDetailPage() {
  const { id } = useParams();
  const product = products.find(p => p.id === +id);
  const { state, dispatch, toast } = useApp();
  const navigate = useNavigate();
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState('desc');
  const [reviewText, setReviewText] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);

  if (!product) return (
    <div className="container" style={{ padding: '150px 0', textAlign: 'center' }}>
      <span style={{ fontSize: '64px' }}>😕</span>
      <h2 style={{ marginTop: '16px' }}>Product not found</h2>
      <Link to="/products" className="btn btn-primary" style={{ marginTop: '20px' }}><ArrowLeft size={16} /> Back to Shop</Link>
    </div>
  );

  const inWishlist = state.wishlist.some(i => i.id === product.id);
  const reviews = state.reviews[product.id] || [];
  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  const addToCart = () => {
    if (!state.user) { toast('Please login to add items to cart', 'error'); return; }
    for (let i = 0; i < qty; i++) dispatch({ type: 'ADD_TO_CART', payload: product });
    toast(`${product.name} x${qty} added to cart!`, 'success');
  };

  const toggleWish = () => {
    if (!state.user) { toast('Please login to use wishlist', 'error'); return; }
    dispatch({ type: 'TOGGLE_WISHLIST', payload: product });
    toast(inWishlist ? 'Removed from wishlist' : 'Added to wishlist!', inWishlist ? 'info' : 'success');
  };

  const submitReview = (e) => {
    e.preventDefault();
    if (!state.user) { toast('Please login to leave a review', 'error'); return; }
    if (!reviewText.trim()) { toast('Please write a review', 'error'); return; }
    dispatch({
      type: 'ADD_REVIEW',
      payload: {
        productId: product.id,
        review: {
          id: Date.now(),
          user: state.user.name,
          rating: reviewRating,
          text: reviewText.trim(),
          date: new Date().toISOString(),
        },
      },
    });
    setReviewText('');
    setReviewRating(5);
    toast('Review submitted! Thank you.', 'success');
  };

  const share = () => {
    navigator.clipboard?.writeText(window.location.href);
    toast('Link copied to clipboard!', 'success');
  };

  return (
    <div className="pd-page">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="pd-breadcrumb">
          <Link to="/">Home</Link> <ChevronRight size={14} />
          <Link to="/products">Shop</Link> <ChevronRight size={14} />
          <Link to={`/products?cat=${product.category}`}>{product.category}</Link> <ChevronRight size={14} />
          <span>{product.name}</span>
        </nav>

        <div className="pd-main">
          {/* Image */}
          <div className="pd-image-col">
            <div className="pd-image-wrap">
              <img src={product.images[0]} alt={product.name} className="pd-image" />
              {product.discount > 0 && <span className="pc-discount" style={{ fontSize: '14px', padding: '6px 14px' }}>-{product.discount}%</span>}
            </div>
          </div>

          {/* Info */}
          <div className="pd-info-col">
            <div className="pd-shop-name">
              <span className="badge badge-primary">{product.shop}</span>
              {product.isNew && <span className="badge badge-success">New Arrival</span>}
            </div>
            <h1 className="pd-title">{product.name}</h1>

            <div className="pd-rating-row">
              <div className="stars">
                {[1,2,3,4,5].map(s => (
                  <Star key={s} size={18} fill={s <= Math.round(product.rating) ? '#fbbf24' : 'none'} color={s <= Math.round(product.rating) ? '#fbbf24' : '#6b6d7d'} />
                ))}
              </div>
              <span style={{ fontWeight: 700, color: 'var(--star-color)' }}>{product.rating}</span>
              <span style={{ color: 'var(--text-muted)', fontSize: '14px' }}>({product.reviewCount + reviews.length} reviews)</span>
              <span style={{ color: 'var(--text-muted)', fontSize: '14px' }}>•</span>
              <span style={{ color: 'var(--accent)', fontSize: '14px', fontWeight: 600 }}>{product.sold} sold</span>
            </div>

            <div className="pd-price-row">
              <span className="pd-price">₹{product.price}</span>
              {product.originalPrice > product.price && (
                <>
                  <span className="pd-orig">₹{product.originalPrice}</span>
                  <span className="badge badge-danger">Save ₹{product.originalPrice - product.price}</span>
                </>
              )}
            </div>

            <p className="pd-desc">{product.description}</p>

            {/* Tags */}
            <div className="pd-tags">
              {product.tags.map(t => <span key={t} className="pd-tag">#{t}</span>)}
            </div>

            {/* Qty + Add to Cart */}
            <div className="pd-action-row">
              <div className="pd-qty-control">
                <button className="btn btn-ghost btn-icon" onClick={() => setQty(Math.max(1, qty - 1))} id="qty-minus"><Minus size={16} /></button>
                <span className="pd-qty-num">{qty}</span>
                <button className="btn btn-ghost btn-icon" onClick={() => setQty(Math.min(product.stock, qty + 1))} id="qty-plus"><Plus size={16} /></button>
              </div>
              <button className="btn btn-primary pd-cart-btn" onClick={addToCart} id="pd-add-cart" disabled={product.stock === 0}>
                <ShoppingCart size={18} /> {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
              </button>
              <button className={`btn btn-secondary btn-icon pd-wish-btn${inWishlist ? ' active' : ''}`} onClick={toggleWish} id="pd-wish-btn">
                <Heart size={18} fill={inWishlist ? '#ff6584' : 'none'} color={inWishlist ? '#ff6584' : undefined} />
              </button>
              <button className="btn btn-secondary btn-icon" onClick={share} id="pd-share-btn"><Share2 size={18} /></button>
            </div>

            {/* Stock */}
            {product.stock > 0 && product.stock < 20 && (
              <p style={{ color: 'var(--accent-orange)', fontSize: '14px', fontWeight: 600 }}>⚡ Only {product.stock} left in stock!</p>
            )}

            {/* Trust badges */}
            <div className="pd-trust">
              <div className="pd-trust-item"><Truck size={16} /> Free shipping above ₹999</div>
              <div className="pd-trust-item"><RotateCcw size={16} /> 7-day easy returns</div>
              <div className="pd-trust-item"><Shield size={16} /> Secure checkout</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="pd-tabs">
          <div className="pd-tab-header">
            {['desc', 'reviews'].map(tab => (
              <button
                key={tab}
                className={`pd-tab-btn${activeTab === tab ? ' active' : ''}`}
                onClick={() => setActiveTab(tab)}
                id={`tab-${tab}`}
              >
                {tab === 'desc' ? 'Description' : `Reviews (${product.reviewCount + reviews.length})`}
              </button>
            ))}
          </div>
          <div className="pd-tab-body">
            {activeTab === 'desc' && (
              <div className="pd-tab-desc">
                <p>{product.description}</p>
                <div className="pd-spec-grid">
                  <div><strong>Category</strong><span>{product.category}</span></div>
                  <div><strong>Seller</strong><span>{product.shop}</span></div>
                  <div><strong>Stock</strong><span>{product.stock} units</span></div>
                  <div><strong>Sold</strong><span>{product.sold} units</span></div>
                </div>
              </div>
            )}
            {activeTab === 'reviews' && (
              <div className="pd-tab-reviews">
                {/* Write review */}
                <form className="review-form card" onSubmit={submitReview}>
                  <h4>Write a Review</h4>
                  <div className="review-stars-input">
                    {[1,2,3,4,5].map(s => (
                      <Star
                        key={s}
                        size={24}
                        fill={(hoverRating || reviewRating) >= s ? '#fbbf24' : 'none'}
                        color={(hoverRating || reviewRating) >= s ? '#fbbf24' : '#6b6d7d'}
                        style={{ cursor: 'pointer' }}
                        onMouseEnter={() => setHoverRating(s)}
                        onMouseLeave={() => setHoverRating(0)}
                        onClick={() => setReviewRating(s)}
                      />
                    ))}
                  </div>
                  <textarea
                    className="input"
                    rows="3"
                    placeholder="Share your experience with this product..."
                    value={reviewText}
                    onChange={e => setReviewText(e.target.value)}
                    id="review-text"
                    style={{ resize: 'vertical' }}
                  />
                  <button type="submit" className="btn btn-primary btn-sm" id="submit-review">Submit Review</button>
                </form>

                {/* Existing reviews */}
                <div className="reviews-list">
                  {reviews.length === 0 && (
                    <p style={{ color: 'var(--text-muted)', padding: '20px 0' }}>No reviews yet. Be the first to review!</p>
                  )}
                  {reviews.map(r => (
                    <div key={r.id} className="review-item card">
                      <div className="review-header">
                        <span className="review-user">{r.user}</span>
                        <div className="stars">
                          {[1,2,3,4,5].map(s => (
                            <Star key={s} size={13} fill={s <= r.rating ? '#fbbf24' : 'none'} color={s <= r.rating ? '#fbbf24' : '#6b6d7d'} />
                          ))}
                        </div>
                        <span className="review-date">{new Date(r.date).toLocaleDateString()}</span>
                      </div>
                      <p className="review-text">{r.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="pd-related">
            <h2 className="section-title" style={{ fontSize: '24px', marginBottom: '24px' }}>You May Also Like</h2>
            <div className="products-grid">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>

      <style>{`
        .pd-page { padding: 90px 0 40px; }
        .pd-breadcrumb { display: flex; align-items: center; gap: 8px; font-size: 13px; color: var(--text-muted); margin-bottom: 32px; flex-wrap: wrap; }
        .pd-breadcrumb a { color: var(--text-secondary); transition: color 0.2s; }
        .pd-breadcrumb a:hover { color: var(--primary-light); }
        .pd-breadcrumb span:last-child { color: var(--text-primary); font-weight: 500; }
        .pd-main { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; margin-bottom: 48px; }
        .pd-image-wrap { position: relative; border-radius: var(--radius); overflow: hidden; background: var(--bg-card); border: 1px solid var(--border); }
        .pd-image { width: 100%; aspect-ratio: 1; object-fit: cover; }
        .pd-info-col { display: flex; flex-direction: column; gap: 16px; }
        .pd-shop-name { display: flex; gap: 8px; flex-wrap: wrap; }
        .pd-title { font-size: 28px; font-weight: 800; line-height: 1.2; }
        .pd-rating-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
        .pd-price-row { display: flex; align-items: baseline; gap: 12px; }
        .pd-price { font-size: 32px; font-weight: 900; font-family: 'Outfit'; }
        .pd-orig { font-size: 18px; color: var(--text-muted); text-decoration: line-through; }
        .pd-desc { color: var(--text-secondary); line-height: 1.7; font-size: 15px; }
        .pd-tags { display: flex; gap: 8px; flex-wrap: wrap; }
        .pd-tag { font-size: 12px; color: var(--primary-light); background: rgba(108,99,255,0.1); padding: 4px 10px; border-radius: 100px; font-weight: 500; }
        .pd-action-row { display: flex; gap: 12px; align-items: center; flex-wrap: wrap; }
        .pd-qty-control {
          display: flex; align-items: center; gap: 4px;
          background: var(--bg-glass); border: 1px solid var(--border);
          border-radius: var(--radius-sm); padding: 4px;
        }
        .pd-qty-num { width: 40px; text-align: center; font-weight: 700; font-size: 16px; }
        .pd-cart-btn { flex: 1; justify-content: center; padding: 14px 24px; }
        .pd-cart-btn:disabled { opacity: 0.5; cursor: not-allowed; }
        .pd-wish-btn.active { border-color: rgba(255,101,132,0.5); background: rgba(255,101,132,0.1); }
        .pd-trust { display: flex; gap: 20px; flex-wrap: wrap; padding-top: 8px; border-top: 1px solid var(--border); }
        .pd-trust-item { display: flex; align-items: center; gap: 6px; font-size: 13px; color: var(--text-secondary); }
        .pd-tabs { margin-bottom: 48px; }
        .pd-tab-header { display: flex; gap: 4px; border-bottom: 1px solid var(--border); margin-bottom: 24px; }
        .pd-tab-btn {
          padding: 12px 20px; background: none; border: none; border-bottom: 2px solid transparent;
          color: var(--text-secondary); font-size: 15px; font-weight: 600; cursor: pointer;
          transition: var(--transition);
        }
        .pd-tab-btn.active { color: var(--primary-light); border-bottom-color: var(--primary); }
        .pd-tab-btn:hover { color: var(--text-primary); }
        .pd-tab-body { min-height: 200px; }
        .pd-tab-desc p { color: var(--text-secondary); line-height: 1.7; margin-bottom: 24px; }
        .pd-spec-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 16px; }
        .pd-spec-grid > div { background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: 16px; display: flex; flex-direction: column; gap: 4px; }
        .pd-spec-grid strong { font-size: 12px; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.05em; }
        .pd-spec-grid span { font-weight: 600; text-transform: capitalize; }
        .review-form { padding: 24px; margin-bottom: 24px; display: flex; flex-direction: column; gap: 12px; }
        .review-form h4 { font-size: 16px; font-weight: 700; }
        .review-stars-input { display: flex; gap: 4px; }
        .reviews-list { display: flex; flex-direction: column; gap: 12px; }
        .review-item { padding: 20px; }
        .review-header { display: flex; align-items: center; gap: 12px; margin-bottom: 8px; flex-wrap: wrap; }
        .review-user { font-weight: 700; font-size: 14px; }
        .review-date { font-size: 12px; color: var(--text-muted); margin-left: auto; }
        .review-text { color: var(--text-secondary); font-size: 14px; line-height: 1.6; }
        .pd-related { margin-top: 24px; }
        .products-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 24px; }
        @media (max-width: 768px) {
          .pd-main { grid-template-columns: 1fr; gap: 24px; }
          .pd-title { font-size: 22px; }
          .pd-price { font-size: 26px; }
        }
      `}</style>
    </div>
  );
}
