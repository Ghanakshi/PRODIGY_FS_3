import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { User, Mail, Phone, MapPin, Save, LogOut, ShoppingBag, Heart, Package } from 'lucide-react';

export default function ProfilePage() {
  const { state, dispatch, toast } = useApp();
  const { user } = state;
  const navigate = useNavigate();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', phone: user?.phone || '', address: user?.address || '' });

  if (!user) {
    navigate('/login');
    return null;
  }

  const handleSave = () => {
    if (!form.name.trim()) { toast('Name is required', 'error'); return; }
    dispatch({ type: 'UPDATE_PROFILE', payload: form });
    setEditing(false);
    toast('Profile updated successfully!', 'success');
  };

  const handleLogout = () => {
    dispatch({ type: 'LOGOUT' });
    toast('Logged out successfully', 'info');
    navigate('/');
  };

  const orderCount = state.orders.filter(o => o.items).length;

  return (
    <div className="profile-page">
      <div className="container">
        <h1 className="section-title" style={{ paddingTop: '100px', marginBottom: '32px' }}>My Profile</h1>

        <div className="profile-layout">
          {/* Profile Card */}
          <div className="profile-card card">
            <div className="profile-avatar">
              <span className="avatar-big">{user.name?.charAt(0).toUpperCase()}</span>
            </div>
            <h2 className="profile-name">{user.name}</h2>
            <p className="profile-email">{user.email}</p>
            {user.isAdmin && <span className="badge badge-primary" style={{ marginTop: '8px' }}>Admin</span>}

            <div className="divider" />

            <div className="profile-stats">
              <div className="ps-item">
                <Package size={18} />
                <div><p className="ps-num">{orderCount}</p><p className="ps-label">Orders</p></div>
              </div>
              <div className="ps-item">
                <Heart size={18} />
                <div><p className="ps-num">{state.wishlist.length}</p><p className="ps-label">Wishlist</p></div>
              </div>
              <div className="ps-item">
                <ShoppingBag size={18} />
                <div><p className="ps-num">{state.cart.length}</p><p className="ps-label">In Cart</p></div>
              </div>
            </div>

            <div className="divider" />

            <button className="btn btn-danger w-full" style={{ justifyContent: 'center' }} onClick={handleLogout} id="profile-logout">
              <LogOut size={16} /> Logout
            </button>
          </div>

          {/* Profile Details */}
          <div className="profile-details card" style={{ padding: '32px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 700 }}>Personal Information</h3>
              {!editing ? (
                <button className="btn btn-secondary btn-sm" onClick={() => setEditing(true)} id="edit-profile-btn">Edit Profile</button>
              ) : (
                <button className="btn btn-primary btn-sm" onClick={handleSave} id="save-profile-btn"><Save size={14} /> Save Changes</button>
              )}
            </div>
            <div className="divider" />

            <div className="profile-form-grid">
              <div className="input-group">
                <label className="input-label"><User size={12} style={{ verticalAlign: 'middle' }} /> Full Name</label>
                {editing ? (
                  <input className="input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} id="pf-name" />
                ) : (
                  <p className="profile-value">{user.name}</p>
                )}
              </div>
              <div className="input-group">
                <label className="input-label"><Mail size={12} style={{ verticalAlign: 'middle' }} /> Email</label>
                <p className="profile-value">{user.email}</p>
              </div>
              <div className="input-group">
                <label className="input-label"><Phone size={12} style={{ verticalAlign: 'middle' }} /> Phone</label>
                {editing ? (
                  <input className="input" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="Enter phone number" id="pf-phone" />
                ) : (
                  <p className="profile-value">{user.phone || 'Not set'}</p>
                )}
              </div>
              <div className="input-group" style={{ gridColumn: '1 / -1' }}>
                <label className="input-label"><MapPin size={12} style={{ verticalAlign: 'middle' }} /> Address</label>
                {editing ? (
                  <textarea className="input" rows="3" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} placeholder="Enter your address" id="pf-address" style={{ resize: 'vertical' }} />
                ) : (
                  <p className="profile-value">{user.address || 'Not set'}</p>
                )}
              </div>
            </div>

            <div className="divider" style={{ margin: '28px 0 20px' }} />
            <h3 style={{ fontSize: '18px', fontWeight: 700, marginBottom: '16px' }}>Account Info</h3>
            <div className="profile-form-grid">
              <div className="input-group">
                <label className="input-label">Account Type</label>
                <p className="profile-value">{user.isAdmin ? 'Administrator' : 'Customer'}</p>
              </div>
              <div className="input-group">
                <label className="input-label">Member Since</label>
                <p className="profile-value">{new Date(user.id).toLocaleDateString()}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .profile-page { padding-bottom: 40px; }
        .profile-layout { display: grid; grid-template-columns: 300px 1fr; gap: 32px; align-items: start; }
        .profile-card { padding: 32px; text-align: center; position: sticky; top: 80px; }
        .profile-avatar { margin-bottom: 16px; }
        .avatar-big {
          width: 80px; height: 80px; display: inline-flex; align-items: center; justify-content: center;
          background: linear-gradient(135deg, var(--primary), var(--secondary)); border-radius: 50%;
          font-size: 32px; font-weight: 800; color: #fff; font-family: 'Outfit';
        }
        .profile-name { font-size: 20px; font-weight: 700; }
        .profile-email { font-size: 14px; color: var(--text-muted); margin-top: 4px; }
        .profile-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
        .ps-item { display: flex; flex-direction: column; align-items: center; gap: 4px; color: var(--text-secondary); }
        .ps-num { font-size: 18px; font-weight: 800; color: var(--text-primary); font-family: 'Outfit'; }
        .ps-label { font-size: 11px; color: var(--text-muted); }
        .profile-form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
        .profile-value { font-size: 15px; color: var(--text-primary); font-weight: 500; padding: 8px 0; }
        @media (max-width: 768px) {
          .profile-layout { grid-template-columns: 1fr; }
          .profile-card { position: static; }
          .profile-form-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}
