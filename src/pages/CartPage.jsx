import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Minus, Plus, X, ShoppingBag, ArrowRight, Trash2, ShoppingCart } from 'lucide-react';

export default function CartPage() {
  const { state, dispatch, toast } = useApp();
  const { cart } = state;

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const savings = cart.reduce((s, i) => s + (i.originalPrice - i.price) * i.qty, 0);
  const shipping = subtotal > 999 ? 0 : 79;
  const total = subtotal + shipping;

  const updateQty = (id, qty) => dispatch({ type: 'UPDATE_QTY', payload: { id, qty } });
  const remove = (id, name) => { dispatch({ type: 'REMOVE_FROM_CART', payload: id }); toast(`${name} removed from cart`, 'info'); };

  if (cart.length === 0) {
    return (
      <div className="cart-page container" style={{ paddingTop: '120px', textAlign: 'center' }}>
        <div style={{ padding: '60px 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
          <span style={{ fontSize: '72px' }}>🛒</span>
          <h2>Your cart is empty</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Looks like you haven't added anything yet.</p>
          <Link to="/products" className="btn btn-primary" id="cart-shop-btn"><ShoppingBag size={16} /> Start Shopping</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <h1 className="section-title" style={{ paddingTop: '100px', marginBottom: '32px' }}>
          <ShoppingCart size={28} style={{ marginRight: '12px', verticalAlign: 'middle' }} />
          Shopping Cart <span style={{ color: 'var(--text-muted)', fontSize: '20px', fontWeight: 500 }}>({cart.length} items)</span>
        </h1>

        <div className="cart-layout">
          {/* Cart Items */}
          <div className="cart-items">
            {cart.map(item => (
              <div key={item.id} className="cart-item card">
                <Link to={`/product/${item.id}`} className="cart-item-img">
                  <img src={item.images[0]} alt={item.name} />
                </Link>
                <div className="cart-item-info">
                  <div className="cart-item-top">
                    <div>
                      <p className="cart-item-shop">{item.shop}</p>
                      <Link to={`/product/${item.id}`} className="cart-item-name">{item.name}</Link>
                    </div>
                    <button className="btn btn-ghost btn-icon" onClick={() => remove(item.id, item.name)} id={`remove-${item.id}`}><Trash2 size={16} color="#ff6584" /></button>
                  </div>
                  <div className="cart-item-bottom">
                    <div className="cart-item-qty">
                      <button className="btn btn-ghost btn-icon btn-sm" onClick={() => updateQty(item.id, item.qty - 1)} id={`qty-dec-${item.id}`}><Minus size={14} /></button>
                      <span className="cart-qty-num">{item.qty}</span>
                      <button className="btn btn-ghost btn-icon btn-sm" onClick={() => updateQty(item.id, item.qty + 1)} id={`qty-inc-${item.id}`}><Plus size={14} /></button>
                    </div>
                    <div className="cart-item-prices">
                      <span className="cart-item-total">₹{item.price * item.qty}</span>
                      {item.originalPrice > item.price && <span className="cart-item-orig">₹{item.originalPrice * item.qty}</span>}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="cart-summary card">
            <h3>Order Summary</h3>
            <div className="divider" />
            <div className="summary-row"><span>Subtotal</span><span>₹{subtotal}</span></div>
            {savings > 0 && <div className="summary-row savings"><span>You Save</span><span>-₹{savings}</span></div>}
            <div className="summary-row"><span>Shipping</span><span>{shipping === 0 ? <span style={{ color: 'var(--accent)' }}>FREE</span> : `₹${shipping}`}</span></div>
            {shipping > 0 && <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Free shipping on orders above ₹999</p>}
            <div className="divider" />
            <div className="summary-row total"><span>Total</span><span>₹{total}</span></div>
            <Link to="/checkout" className="btn btn-primary w-full" style={{ justifyContent: 'center', marginTop: '8px' }} id="checkout-btn">
              Proceed to Checkout <ArrowRight size={16} />
            </Link>
            <Link to="/products" className="btn btn-ghost w-full" style={{ justifyContent: 'center' }} id="cart-continue-shopping">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        .cart-page { padding-bottom: 40px; }
        .cart-layout { display: grid; grid-template-columns: 1fr 380px; gap: 32px; align-items: flex-start; }
        .cart-items { display: flex; flex-direction: column; gap: 16px; }
        .cart-item { display: flex; gap: 16px; padding: 16px; }
        .cart-item-img { width: 120px; height: 120px; border-radius: var(--radius-sm); overflow: hidden; flex-shrink: 0; }
        .cart-item-img img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.3s; }
        .cart-item-img:hover img { transform: scale(1.05); }
        .cart-item-info { flex: 1; display: flex; flex-direction: column; justify-content: space-between; }
        .cart-item-top { display: flex; justify-content: space-between; gap: 8px; }
        .cart-item-shop { font-size: 11px; color: var(--primary-light); text-transform: uppercase; font-weight: 600; letter-spacing: 0.05em; }
        .cart-item-name { font-weight: 600; font-size: 15px; color: var(--text-primary); transition: color 0.2s; display: block; margin-top: 4px; }
        .cart-item-name:hover { color: var(--primary-light); }
        .cart-item-bottom { display: flex; justify-content: space-between; align-items: center; margin-top: auto; }
        .cart-item-qty {
          display: flex; align-items: center; gap: 2px;
          background: var(--bg-glass); border: 1px solid var(--border);
          border-radius: var(--radius-sm); padding: 2px;
        }
        .cart-qty-num { width: 32px; text-align: center; font-weight: 700; font-size: 14px; }
        .cart-item-prices { text-align: right; }
        .cart-item-total { font-size: 18px; font-weight: 800; font-family: 'Outfit'; }
        .cart-item-orig { display: block; font-size: 13px; color: var(--text-muted); text-decoration: line-through; }
        .cart-summary { padding: 28px; position: sticky; top: 80px; }
        .cart-summary h3 { font-size: 18px; font-weight: 700; }
        .summary-row { display: flex; justify-content: space-between; font-size: 14px; color: var(--text-secondary); padding: 6px 0; }
        .summary-row.savings { color: var(--accent); font-weight: 600; }
        .summary-row.total { font-size: 20px; font-weight: 800; color: var(--text-primary); font-family: 'Outfit'; padding: 8px 0; }
        @media (max-width: 900px) {
          .cart-layout { grid-template-columns: 1fr; }
          .cart-summary { position: static; }
        }
        @media (max-width: 600px) {
          .cart-item { flex-direction: column; }
          .cart-item-img { width: 100%; height: 180px; }
        }
      `}</style>
    </div>
  );
}
