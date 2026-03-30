import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { products as initialProducts } from '../data/products';
import {
  LayoutDashboard, Users, Package, ShoppingBag, TrendingUp,
  DollarSign, Activity, AlertTriangle, Plus, Edit, Trash2, Search
} from 'lucide-react';

export default function AdminPage() {
  const { state, dispatch, toast } = useApp();
  const { user, users, orders } = state;
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // For demo purposes, we'll use local state to manage products if not in context
  const [productsList, setProductsList] = useState(initialProducts);

  if (!user?.isAdmin) {
    return (
      <div className="container" style={{ padding: '150px 0', textAlign: 'center' }}>
        <AlertTriangle size={64} color="#ff6584" style={{ marginBottom: '16px' }} />
        <h2>Access Denied</h2>
        <p style={{ color: 'var(--text-secondary)' }}>You don't have permission to view this page.</p>
        <button className="btn btn-primary" style={{ marginTop: '20px' }} onClick={() => navigate('/')}>Return to Store</button>
      </div>
    );
  }

  // Calculate stats
  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const totalProducts = productsList.length;
  const totalUsers = users.length;
  const activeOrders = orders.filter(o => o.status !== 'Delivered').length;

  const handleUpdateOrderStatus = (orderId, newStatus) => {
    toast(`Order ${orderId} marked as ${newStatus}`, 'success');
  };

  return (
    <div className="admin-page">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <span className="logo-emoji">🛍️</span>
          <h2>LocalMart Admin</h2>
        </div>
        
        <nav className="admin-nav">
          <button className={`admin-nav-btn${activeTab === 'dashboard' ? ' active' : ''}`} onClick={() => setActiveTab('dashboard')}>
            <LayoutDashboard size={18} /> Dashboard
          </button>
          <button className={`admin-nav-btn${activeTab === 'products' ? ' active' : ''}`} onClick={() => setActiveTab('products')}>
            <ShoppingBag size={18} /> Products
          </button>
          <button className={`admin-nav-btn${activeTab === 'orders' ? ' active' : ''}`} onClick={() => setActiveTab('orders')}>
            <Package size={18} /> Orders
          </button>
          <button className={`admin-nav-btn${activeTab === 'users' ? ' active' : ''}`} onClick={() => setActiveTab('users')}>
            <Users size={18} /> Users
          </button>
        </nav>
        
        <div className="admin-user">
          <div className="admin-avatar">{user.name.charAt(0)}</div>
          <div>
            <p style={{ fontSize: '14px', fontWeight: 'bold' }}>{user.name}</p>
            <p style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Administrator</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        {/* Topbar */}
        <header className="admin-topbar">
          <div>
            <h1 className="admin-title">
              {activeTab === 'dashboard' && 'Dashboard Overview'}
              {activeTab === 'products' && 'Product Management'}
              {activeTab === 'orders' && 'Order Management'}
              {activeTab === 'users' && 'User Management'}
            </h1>
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Welcome back, manage your store easily.</p>
          </div>
          <div className="admin-actions">
            <div className="admin-search">
              <Search size={16} />
              <input type="text" placeholder="Search..." />
            </div>
          </div>
        </header>

        <div className="admin-content">
          {/* DASHBOARD TAB */}
          {activeTab === 'dashboard' && (
            <>
              {/* Stat Cards */}
              <div className="admin-stats-grid">
                <div className="admin-stat-card card">
                  <div className="stat-icon-wrap" style={{ background: 'rgba(108,99,255,0.15)', color: 'var(--primary-light)' }}>
                    <DollarSign size={24} />
                  </div>
                  <div className="stat-info">
                    <p className="stat-label">Total Revenue</p>
                    <p className="stat-value">₹{totalRevenue.toLocaleString()}</p>
                  </div>
                </div>
                <div className="admin-stat-card card">
                  <div className="stat-icon-wrap" style={{ background: 'rgba(67,233,123,0.15)', color: '#43e97b' }}>
                    <Package size={24} />
                  </div>
                  <div className="stat-info">
                    <p className="stat-label">Active Orders</p>
                    <p className="stat-value">{activeOrders}</p>
                  </div>
                </div>
                <div className="admin-stat-card card">
                  <div className="stat-icon-wrap" style={{ background: 'rgba(247,151,30,0.15)', color: '#f7971e' }}>
                    <ShoppingBag size={24} />
                  </div>
                  <div className="stat-info">
                    <p className="stat-label">Total Products</p>
                    <p className="stat-value">{totalProducts}</p>
                  </div>
                </div>
                <div className="admin-stat-card card">
                  <div className="stat-icon-wrap" style={{ background: 'rgba(255,101,132,0.15)', color: '#ff6584' }}>
                    <Users size={24} />
                  </div>
                  <div className="stat-info">
                    <p className="stat-label">Total Users</p>
                    <p className="stat-value">{totalUsers}</p>
                  </div>
                </div>
              </div>

              <div className="admin-grid-2">
                {/* Recent Orders */}
                <div className="admin-panel card">
                  <div className="panel-header">
                    <h3>Recent Orders</h3>
                    <button className="btn btn-ghost btn-sm" onClick={() => setActiveTab('orders')}>View All</button>
                  </div>
                  <div className="table-responsive">
                    <table className="admin-table">
                      <thead>
                        <tr>
                          <th>Order ID</th>
                          <th>Customer</th>
                          <th>Date</th>
                          <th>Amount</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orders.slice(0, 5).map(o => (
                          <tr key={o.id}>
                            <td className="fw-500">{o.id}</td>
                            <td>{o.shipping?.name || 'Unknown'}</td>
                            <td>{new Date(o.date).toLocaleDateString()}</td>
                            <td className="fw-bold">₹{o.total}</td>
                            <td>
                              <span className={`status-badge status-${o.status?.toLowerCase() || 'processing'}`}>
                                {o.status || 'Processing'}
                              </span>
                            </td>
                          </tr>
                        ))}
                        {orders.length === 0 && (
                          <tr><td colSpan="5" className="text-center">No orders found</td></tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Top Selling Products */}
                <div className="admin-panel card">
                  <div className="panel-header">
                    <h3>Top Selling Products</h3>
                  </div>
                  <div className="list-group">
                    {[...productsList].sort((a,b) => b.sold - a.sold).slice(0, 5).map(p => (
                      <div key={p.id} className="list-item">
                        <img src={p.images[0]} alt={p.name} className="list-item-img" />
                        <div className="list-item-info">
                          <p className="list-item-title">{p.name}</p>
                          <p className="list-item-sub">{p.category} • {p.shop}</p>
                        </div>
                        <div className="list-item-stats">
                          <p className="fw-bold">₹{p.price}</p>
                          <p className="text-success" style={{ fontSize: '12px' }}>{p.sold} sold</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* PRODUCTS TAB */}
          {activeTab === 'products' && (
            <div className="admin-panel card">
              <div className="panel-header">
                <h3>All Products</h3>
                <button className="btn btn-primary btn-sm"><Plus size={14} /> Add Product</button>
              </div>
              <div className="table-responsive">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Image</th>
                      <th>Product Name</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th>Stock</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {productsList.map(p => (
                      <tr key={p.id}>
                        <td><img src={p.images[0]} alt={p.name} className="table-img" /></td>
                        <td>
                          <p className="fw-600">{p.name}</p>
                          <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{p.shop}</p>
                        </td>
                        <td><span className="badge badge-primary">{p.category}</span></td>
                        <td className="fw-bold">₹{p.price}</td>
                        <td>
                          <span className={`stock-badge ${p.stock < 20 ? 'low' : 'good'}`}>
                            {p.stock} units
                          </span>
                        </td>
                        <td>
                          <div className="action-btns">
                            <button className="btn btn-icon btn-ghost btn-sm"><Edit size={14} /></button>
                            <button className="btn btn-icon btn-ghost btn-sm text-danger"><Trash2 size={14} /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ORDERS TAB */}
          {activeTab === 'orders' && (
            <div className="admin-panel card">
              <div className="panel-header">
                <h3>All Orders</h3>
              </div>
              <div className="table-responsive">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Customer</th>
                      <th>Date</th>
                      <th>Total</th>
                      <th>Payment</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map(o => (
                      <tr key={o.id}>
                        <td className="fw-600">{o.id}</td>
                        <td>
                          <p className="fw-500">{o.shipping?.name}</p>
                          <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{o.shipping?.city}</p>
                        </td>
                        <td>{new Date(o.date).toLocaleDateString()}</td>
                        <td className="fw-bold">₹{o.total}</td>
                        <td><span className="badge badge-secondary">{o.payment?.toUpperCase()}</span></td>
                        <td>
                          <select 
                            className={`status-select status-${o.status?.toLowerCase() || 'processing'}`}
                            value={o.status || 'Processing'}
                            onChange={(e) => handleUpdateOrderStatus(o.id, e.target.value)}
                          >
                            <option value="Processing">Processing</option>
                            <option value="Shipped">Shipped</option>
                            <option value="Delivered">Delivered</option>
                          </select>
                        </td>
                        <td>
                          <button className="btn btn-ghost btn-sm">View Details</button>
                        </td>
                      </tr>
                    ))}
                    {orders.length === 0 && (
                      <tr><td colSpan="7" className="text-center">No orders found</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* USERS TAB */}
          {activeTab === 'users' && (
            <div className="admin-panel card">
              <div className="panel-header">
                <h3>Registered Users</h3>
              </div>
              <div className="table-responsive">
                <table className="admin-table">
                  <thead>
                    <tr>
                      <th>User</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Joined</th>
                      <th>Orders</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map(u => (
                      <tr key={u.id}>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <div className="table-avatar">{u.name?.charAt(0).toUpperCase() || 'U'}</div>
                            <span className="fw-600">{u.name}</span>
                          </div>
                        </td>
                        <td>{u.email}</td>
                        <td>
                          {u.isAdmin ? <span className="badge badge-primary">Admin</span> : <span className="badge badge-secondary">Customer</span>}
                        </td>
                        <td>{new Date(u.id).toLocaleDateString()}</td>
                        <td>{u.orderHistory?.length || 0}</td>
                        <td>
                          <button className="btn btn-ghost btn-icon btn-sm"><Edit size={14} /></button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </div>
      </main>

      <style>{`
        .admin-page { 
          display: flex; 
          min-height: 100vh;
          background: var(--bg-dark);
        }
        
        .admin-sidebar {
          width: 260px;
          background: var(--bg-card);
          border-right: 1px solid var(--border);
          display: flex;
          flex-direction: column;
          position: sticky;
          top: 0;
          height: 100vh;
          flex-shrink: 0;
        }
        
        .admin-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 24px;
          border-bottom: 1px solid var(--border);
        }
        
        .admin-brand h2 {
          font-family: 'Outfit';
          font-size: 18px;
          font-weight: 800;
          background: linear-gradient(135deg, var(--primary-light), var(--secondary));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        
        .admin-nav {
          display: flex;
          flex-direction: column;
          gap: 4px;
          padding: 20px 12px;
          flex: 1;
        }
        
        .admin-nav-btn {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 12px 16px;
          background: transparent;
          border: none;
          color: var(--text-secondary);
          border-radius: var(--radius-sm);
          font-size: 15px;
          font-weight: 500;
          cursor: pointer;
          transition: var(--transition);
          text-align: left;
        }
        
        .admin-nav-btn:hover {
          background: var(--bg-glass);
          color: var(--text-primary);
        }
        
        .admin-nav-btn.active {
          background: rgba(108,99,255,0.1);
          color: var(--primary-light);
          position: relative;
        }
        
        .admin-nav-btn.active::before {
          content: '';
          position: absolute;
          left: 0;
          top: 10%;
          bottom: 10%;
          width: 3px;
          background: var(--primary);
          border-radius: 0 4px 4px 0;
        }
        
        .admin-user {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 20px;
          border-top: 1px solid var(--border);
          background: rgba(0,0,0,0.2);
        }
        
        .admin-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: bold;
        }
        
        .admin-main {
          flex: 1;
          display: flex;
          flex-direction: column;
          min-width: 0; /* Important for flex-child truncation */
        }
        
        .admin-topbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 24px 32px;
          background: var(--bg-card);
          border-bottom: 1px solid var(--border);
          position: sticky;
          top: 0;
          z-index: 10;
        }
        
        .admin-title {
          font-size: 24px;
          font-weight: 700;
          margin-bottom: 4px;
        }
        
        .admin-search {
          display: flex;
          align-items: center;
          gap: 8px;
          background: var(--bg-glass);
          border: 1px solid var(--border);
          padding: 8px 16px;
          border-radius: 100px;
          color: var(--text-muted);
        }
        
        .admin-search input {
          background: transparent;
          border: none;
          color: var(--text-primary);
          outline: none;
          width: 200px;
        }
        
        .admin-content {
          padding: 32px;
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        
        .admin-stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 20px;
        }
        
        .admin-stat-card {
          padding: 24px;
          display: flex;
          align-items: center;
          gap: 20px;
        }
        
        .stat-icon-wrap {
          width: 56px;
          height: 56px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .stat-label {
          font-size: 13px;
          color: var(--text-secondary);
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 4px;
        }
        
        .stat-value {
          font-size: 28px;
          font-weight: 800;
          font-family: 'Outfit';
        }
        
        .admin-grid-2 {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 24px;
        }
        
        .admin-panel {
          padding: 24px;
          overflow: hidden;
        }
        
        .panel-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }
        
        .panel-header h3 {
          font-size: 18px;
          font-weight: 700;
        }
        
        .table-responsive {
          overflow-x: auto;
        }
        
        .admin-table {
          width: 100%;
          border-collapse: collapse;
          white-space: nowrap;
        }
        
        .admin-table th {
          text-align: left;
          padding: 12px 16px;
          color: var(--text-muted);
          font-size: 12px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          border-bottom: 1px solid var(--border);
        }
        
        .admin-table td {
          padding: 16px;
          border-bottom: 1px solid rgba(255,255,255,0.05);
          color: var(--text-secondary);
          vertical-align: middle;
        }
        
        .admin-table tr:hover td {
          background: rgba(255,255,255,0.02);
        }
        
        .fw-500 { font-weight: 500; color: var(--text-primary); }
        .fw-600 { font-weight: 600; color: var(--text-primary); }
        .fw-bold { font-weight: 700; color: var(--text-primary); font-family: 'Outfit'; }
        .text-center { text-align: center; }
        .text-danger { color: #ff6584; }
        .text-success { color: #43e97b; }
        
        .status-badge {
          display: inline-block;
          padding: 4px 10px;
          border-radius: 100px;
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
        }
        
        .status-processing { background: rgba(247,151,30,0.15); color: #f7971e; border: 1px solid rgba(247,151,30,0.3); }
        .status-shipped { background: rgba(108,99,255,0.15); color: var(--primary-light); border: 1px solid rgba(108,99,255,0.3); }
        .status-delivered { background: rgba(67,233,123,0.15); color: #43e97b; border: 1px solid rgba(67,233,123,0.3); }
        
        .status-select {
          padding: 6px 12px;
          border-radius: 100px;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          outline: none;
          appearance: none;
        }
        
        .list-group {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        
        .list-item {
          display: flex;
          align-items: center;
          gap: 16px;
        }
        
        .list-item-img {
          width: 48px;
          height: 48px;
          border-radius: 8px;
          object-fit: cover;
        }
        
        .list-item-info {
          flex: 1;
        }
        
        .list-item-title {
          font-size: 14px;
          font-weight: 600;
          color: var(--text-primary);
        }
        
        .list-item-sub {
          font-size: 12px;
          color: var(--text-muted);
          margin-top: 2px;
        }
        
        .list-item-stats {
          text-align: right;
        }
        
        .table-img {
          width: 40px;
          height: 40px;
          border-radius: 6px;
          object-fit: cover;
        }
        
        .table-avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: var(--bg-card-2);
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          font-size: 14px;
        }
        
        .stock-badge {
          display: inline-block;
          font-size: 12px;
          font-weight: 600;
        }
        
        .stock-badge.low { color: #f7971e; }
        .stock-badge.good { color: #43e97b; }
        
        .action-btns {
          display: flex;
          gap: 8px;
        }
        
        @media (max-width: 1024px) {
          .admin-grid-2 { grid-template-columns: 1fr; }
        }
        
        @media (max-width: 768px) {
          .admin-sidebar { display: none; } /* On a real app, you'd add a mobile menu toggle */
        }
      `}</style>
    </div>
  );
}
