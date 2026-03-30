import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Package, ChevronRight, Eye, Truck, CheckCircle, Clock, Box, ShoppingBag } from 'lucide-react';

const statusConfig = {
  Processing: { color: '#f7971e', bg: 'rgba(247,151,30,0.12)', icon: <Clock size={14} /> },
  Shipped: { color: '#6c63ff', bg: 'rgba(108,99,255,0.12)', icon: <Truck size={14} /> },
  Delivered: { color: '#43e97b', bg: 'rgba(67,233,123,0.12)', icon: <CheckCircle size={14} /> },
};

export default function OrdersPage() {
  const { state } = useApp();
  const { user, orders } = state;
  const navigate = useNavigate();

  if (!user) {
    navigate('/login');
    return null;
  }

  const userOrders = orders.filter(o => o.items);

  if (userOrders.length === 0) {
    return (
      <div className="orders-page container" style={{ paddingTop: '120px', textAlign: 'center' }}>
        <div style={{ padding: '60px 0', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
          <span style={{ fontSize: '72px' }}>📦</span>
          <h2>No Orders Yet</h2>
          <p style={{ color: 'var(--text-secondary)' }}>You haven't placed any orders. Start shopping now!</p>
          <Link to="/products" className="btn btn-primary" id="orders-shop-btn"><ShoppingBag size={16} /> Browse Products</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="orders-page">
      <div className="container">
        <h1 className="section-title" style={{ paddingTop: '100px', marginBottom: '8px' }}>
          <Package size={28} style={{ verticalAlign: 'middle', marginRight: '12px' }} />My Orders
        </h1>
        <p className="section-sub" style={{ marginBottom: '32px' }}>{userOrders.length} order(s) placed</p>

        <div className="orders-list">
          {userOrders.map(order => {
            const sc = statusConfig[order.status] || statusConfig.Processing;
            return (
              <div key={order.id} className="order-card card">
                <div className="order-header">
                  <div>
                    <p className="order-id">{order.id}</p>
                    <p className="order-date">{new Date(order.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span className="order-status" style={{ background: sc.bg, color: sc.color, border: `1px solid ${sc.color}30` }}>
                      {sc.icon} {order.status}
                    </span>
                  </div>
                </div>

                {/* Status Progress */}
                <div className="order-progress">
                  {['Processing', 'Shipped', 'Delivered'].map((step, i) => {
                    const steps = ['Processing', 'Shipped', 'Delivered'];
                    const currentIdx = steps.indexOf(order.status);
                    const isActive = i <= currentIdx;
                    const isCurrent = i === currentIdx;
                    return (
                      <div key={step} className={`progress-step${isActive ? ' active' : ''}${isCurrent ? ' current' : ''}`}>
                        <div className="progress-dot">
                          {isActive ? <CheckCircle size={16} /> : <div className="dot-empty" />}
                        </div>
                        <span className="progress-label">{step}</span>
                        {i < 2 && <div className={`progress-line${isActive && i < currentIdx ? ' filled' : ''}`} />}
                      </div>
                    );
                  })}
                </div>

                {/* Items */}
                <div className="order-items">
                  {order.items.map((item, idx) => (
                    <Link to={`/product/${item.id}`} key={idx} className="order-item">
                      <img src={item.images[0]} alt={item.name} className="oi-img" />
                      <div className="oi-info">
                        <p className="oi-name">{item.name}</p>
                        <p className="oi-qty">Qty: {item.qty} × ₹{item.price}</p>
                      </div>
                      <span className="oi-total">₹{item.price * item.qty}</span>
                    </Link>
                  ))}
                </div>

                <div className="order-footer">
                  <div>
                    <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Payment: {order.payment?.toUpperCase()}</p>
                    {order.shipping && <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Ship to: {order.shipping.city}, {order.shipping.state}</p>}
                  </div>
                  <div className="order-total">
                    <span>Total:</span>
                    <span className="ot-amount">₹{order.total}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        .orders-page { padding-bottom: 40px; }
        .orders-list { display: flex; flex-direction: column; gap: 20px; }
        .order-card { padding: 24px; }
        .order-header { display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 12px; margin-bottom: 20px; }
        .order-id { font-weight: 700; font-size: 16px; font-family: 'Outfit'; }
        .order-date { font-size: 13px; color: var(--text-muted); margin-top: 2px; }
        .order-status {
          display: inline-flex; align-items: center; gap: 6px; padding: 6px 14px;
          border-radius: 100px; font-size: 12px; font-weight: 700; text-transform: uppercase;
          letter-spacing: 0.04em;
        }
        .order-progress { display: flex; align-items: center; margin-bottom: 20px; padding: 16px; background: var(--bg-glass); border-radius: var(--radius-sm); }
        .progress-step { display: flex; align-items: center; gap: 8px; flex: 1; }
        .progress-dot { width: 24px; height: 24px; display: flex; align-items: center; justify-content: center; color: var(--text-muted); flex-shrink: 0; }
        .progress-step.active .progress-dot { color: var(--accent); }
        .progress-step.current .progress-dot { color: var(--primary-light); }
        .dot-empty { width: 10px; height: 10px; border-radius: 50%; border: 2px solid var(--text-muted); }
        .progress-label { font-size: 12px; font-weight: 600; color: var(--text-muted); white-space: nowrap; }
        .progress-step.active .progress-label { color: var(--text-primary); }
        .progress-line { flex: 1; height: 2px; background: var(--border); margin: 0 8px; }
        .progress-line.filled { background: var(--accent); }
        .order-items { display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px; }
        .order-item { display: flex; align-items: center; gap: 12px; padding: 10px; background: var(--bg-glass); border-radius: var(--radius-sm); transition: var(--transition); }
        .order-item:hover { background: rgba(108,99,255,0.06); }
        .oi-img { width: 52px; height: 52px; border-radius: 8px; object-fit: cover; }
        .oi-info { flex: 1; }
        .oi-name { font-size: 14px; font-weight: 600; }
        .oi-qty { font-size: 12px; color: var(--text-muted); }
        .oi-total { font-weight: 700; font-family: 'Outfit'; font-size: 15px; }
        .order-footer { display: flex; justify-content: space-between; align-items: flex-end; padding-top: 16px; border-top: 1px solid var(--border); }
        .order-total { display: flex; align-items: baseline; gap: 8px; }
        .order-total span:first-child { font-size: 13px; color: var(--text-muted); }
        .ot-amount { font-size: 22px; font-weight: 800; font-family: 'Outfit'; color: var(--text-primary); }
      `}</style>
    </div>
  );
}
