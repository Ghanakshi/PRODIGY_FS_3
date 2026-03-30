import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { CreditCard, Truck, MapPin, CheckCircle, ArrowLeft, Smartphone, Banknote } from 'lucide-react';

export default function CheckoutPage() {
  const { state, dispatch, toast } = useApp();
  const { cart, user } = state;
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    paymentMethod: 'cod',
  });
  const [step, setStep] = useState(1);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);

  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const shipping = subtotal > 999 ? 0 : 79;
  const total = subtotal + shipping;

  if (!user) {
    return (
      <div className="container" style={{ padding: '150px 0', textAlign: 'center' }}>
        <h2>Please login to checkout</h2>
        <Link to="/login" className="btn btn-primary" style={{ marginTop: '16px' }}>Login</Link>
      </div>
    );
  }

  if (cart.length === 0 && !orderPlaced) {
    return (
      <div className="container" style={{ padding: '150px 0', textAlign: 'center' }}>
        <h2>Your cart is empty</h2>
        <Link to="/products" className="btn btn-primary" style={{ marginTop: '16px' }}>Shop Now</Link>
      </div>
    );
  }

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const validateStep1 = () => {
    if (!form.name || !form.email || !form.phone) {
      toast('Please fill all contact fields', 'error');
      return false;
    }
    if (!/^\d{10}$/.test(form.phone)) {
      toast('Please enter a valid 10-digit phone number', 'error');
      return false;
    }
    return true;
  };

  const validateStep2 = () => {
    if (!form.address || !form.city || !form.state || !form.pincode) {
      toast('Please fill all address fields', 'error');
      return false;
    }
    if (!/^\d{6}$/.test(form.pincode)) {
      toast('Please enter a valid 6-digit pincode', 'error');
      return false;
    }
    return true;
  };

  const placeOrder = () => {
    const order = {
      items: [...cart],
      shipping: { name: form.name, email: form.email, phone: form.phone, address: form.address, city: form.city, state: form.state, pincode: form.pincode },
      payment: form.paymentMethod,
      subtotal,
      shippingCost: shipping,
      total,
    };
    dispatch({ type: 'PLACE_ORDER', payload: order });
    setPlacedOrder({ ...order, id: `ORD-${Date.now()}` });
    setOrderPlaced(true);
    toast('Order placed successfully! 🎉', 'success');
  };

  if (orderPlaced) {
    return (
      <div className="checkout-page">
        <div className="container">
          <div className="order-success" style={{ padding: '120px 0', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <div className="success-icon-wrap">
              <CheckCircle size={64} color="#43e97b" />
            </div>
            <h1 style={{ fontSize: '32px', fontWeight: '800' }}>Order Placed Successfully! 🎉</h1>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '480px' }}>
              Thank you for your order! You'll receive a confirmation email shortly.
              Your order ID is <strong style={{ color: 'var(--primary-light)' }}>{placedOrder?.id}</strong>
            </p>
            <div style={{ display: 'flex', gap: '16px', marginTop: '12px' }}>
              <Link to="/orders" className="btn btn-primary" id="go-orders-btn">View My Orders</Link>
              <Link to="/products" className="btn btn-secondary" id="go-shop-btn">Continue Shopping</Link>
            </div>
          </div>
        </div>
        <style>{`
          .success-icon-wrap {
            width: 100px; height: 100px; border-radius: 50%;
            background: rgba(67,233,123,0.12); display: flex;
            align-items: center; justify-content: center;
            animation: successPop 0.5s ease;
          }
          @keyframes successPop { 0% { transform: scale(0); } 60% { transform: scale(1.2); } 100% { transform: scale(1); } }
        `}</style>
      </div>
    );
  }

  const paymentMethods = [
    { id: 'cod', label: 'Cash on Delivery', icon: <Banknote size={20} />, desc: 'Pay when you receive' },
    { id: 'upi', label: 'UPI', icon: <Smartphone size={20} />, desc: 'Google Pay, PhonePe, Paytm' },
    { id: 'card', label: 'Credit / Debit Card', icon: <CreditCard size={20} />, desc: 'Visa, Mastercard, RuPay' },
  ];

  return (
    <div className="checkout-page">
      <div className="container">
        <div style={{ paddingTop: '100px', marginBottom: '32px' }}>
          <Link to="/cart" className="btn btn-ghost" id="back-to-cart"><ArrowLeft size={16} /> Back to Cart</Link>
          <h1 className="section-title" style={{ marginTop: '16px' }}>Checkout</h1>
        </div>

        {/* Step indicators */}
        <div className="steps-bar">
          {['Contact Info', 'Shipping Address', 'Payment & Review'].map((label, i) => (
            <div key={i} className={`step-item${step > i ? ' done' : ''}${step === i + 1 ? ' active' : ''}`}>
              <div className="step-num">{step > i + 1 ? '✓' : i + 1}</div>
              <span className="step-label">{label}</span>
            </div>
          ))}
        </div>

        <div className="checkout-layout">
          <div className="checkout-form-area">
            {/* Step 1: Contact */}
            {step === 1 && (
              <div className="checkout-step card" style={{ padding: '28px' }}>
                <h3>Contact Information</h3>
                <div className="divider" />
                <div className="form-grid">
                  <div className="input-group"><label className="input-label">Full Name *</label><input className="input" name="name" value={form.name} onChange={handleChange} placeholder="John Doe" id="co-name" /></div>
                  <div className="input-group"><label className="input-label">Email *</label><input className="input" name="email" type="email" value={form.email} onChange={handleChange} placeholder="john@email.com" id="co-email" /></div>
                  <div className="input-group"><label className="input-label">Phone Number *</label><input className="input" name="phone" value={form.phone} onChange={handleChange} placeholder="9876543210" maxLength="10" id="co-phone" /></div>
                </div>
                <button className="btn btn-primary" style={{ marginTop: '20px' }} onClick={() => validateStep1() && setStep(2)} id="co-next-1">
                  Continue to Shipping <ArrowLeft size={14} style={{ transform: 'rotate(180deg)' }} />
                </button>
              </div>
            )}

            {/* Step 2: Address */}
            {step === 2 && (
              <div className="checkout-step card" style={{ padding: '28px' }}>
                <h3><MapPin size={18} style={{ verticalAlign: 'middle', marginRight: '8px' }} />Shipping Address</h3>
                <div className="divider" />
                <div className="form-grid">
                  <div className="input-group" style={{ gridColumn: '1 / -1' }}><label className="input-label">Street Address *</label><input className="input" name="address" value={form.address} onChange={handleChange} placeholder="123 Main Street, Apt 4" id="co-address" /></div>
                  <div className="input-group"><label className="input-label">City *</label><input className="input" name="city" value={form.city} onChange={handleChange} placeholder="Bengaluru" id="co-city" /></div>
                  <div className="input-group"><label className="input-label">State *</label><input className="input" name="state" value={form.state} onChange={handleChange} placeholder="Karnataka" id="co-state" /></div>
                  <div className="input-group"><label className="input-label">Pincode *</label><input className="input" name="pincode" value={form.pincode} onChange={handleChange} placeholder="560001" maxLength="6" id="co-pincode" /></div>
                </div>
                <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
                  <button className="btn btn-secondary" onClick={() => setStep(1)} id="co-back-1"><ArrowLeft size={14} /> Back</button>
                  <button className="btn btn-primary" onClick={() => validateStep2() && setStep(3)} id="co-next-2">Continue to Payment</button>
                </div>
              </div>
            )}

            {/* Step 3: Payment + Review */}
            {step === 3 && (
              <div className="checkout-step card" style={{ padding: '28px' }}>
                <h3><CreditCard size={18} style={{ verticalAlign: 'middle', marginRight: '8px' }} />Payment Method</h3>
                <div className="divider" />
                <div className="payment-options">
                  {paymentMethods.map(pm => (
                    <label key={pm.id} className={`payment-option${form.paymentMethod === pm.id ? ' active' : ''}`} id={`pay-${pm.id}`}>
                      <input type="radio" name="paymentMethod" value={pm.id} checked={form.paymentMethod === pm.id} onChange={handleChange} style={{ display: 'none' }} />
                      <div className="po-icon">{pm.icon}</div>
                      <div><p className="po-label">{pm.label}</p><p className="po-desc">{pm.desc}</p></div>
                      <div className={`po-radio${form.paymentMethod === pm.id ? ' checked' : ''}`} />
                    </label>
                  ))}
                </div>

                <h3 style={{ marginTop: '28px' }}>Order Review</h3>
                <div className="divider" />
                <div className="review-items">
                  {cart.map(item => (
                    <div key={item.id} className="review-item">
                      <img src={item.images[0]} alt={item.name} className="ri-img" />
                      <div className="ri-info"><span className="ri-name">{item.name}</span><span className="ri-qty">Qty: {item.qty}</span></div>
                      <span className="ri-price">₹{item.price * item.qty}</span>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
                  <button className="btn btn-secondary" onClick={() => setStep(2)} id="co-back-2"><ArrowLeft size={14} /> Back</button>
                  <button className="btn btn-primary" style={{ flex: 1, justifyContent: 'center' }} onClick={placeOrder} id="place-order-btn">
                    <CheckCircle size={16} /> Place Order — ₹{total}
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="checkout-summary card" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '700' }}>Summary</h3>
            <div className="divider" />
            <div className="summary-row"><span>Items ({cart.reduce((s, i) => s + i.qty, 0)})</span><span>₹{subtotal}</span></div>
            <div className="summary-row"><span>Shipping</span><span>{shipping === 0 ? <span style={{ color: 'var(--accent)' }}>FREE</span> : `₹${shipping}`}</span></div>
            <div className="divider" />
            <div className="summary-row total"><span>Total</span><span>₹{total}</span></div>
            <div style={{ marginTop: '16px', padding: '12px', background: 'rgba(67,233,123,0.08)', border: '1px solid rgba(67,233,123,0.2)', borderRadius: 'var(--radius-sm)' }}>
              <p style={{ fontSize: '12px', color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Truck size={14} /> {shipping === 0 ? 'You qualify for free shipping!' : `Add ₹${999 - subtotal} more for free shipping`}
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .checkout-page { padding-bottom: 60px; }
        .steps-bar { display: flex; gap: 8px; margin-bottom: 32px; }
        .step-item { display: flex; align-items: center; gap: 10px; flex: 1; padding: 14px 16px; background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-sm); transition: var(--transition); }
        .step-item.active { border-color: var(--primary); background: rgba(108,99,255,0.08); }
        .step-item.done { border-color: rgba(67,233,123,0.4); }
        .step-num { width: 28px; height: 28px; border-radius: 50%; background: var(--bg-glass); border: 1px solid var(--border); display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 700; }
        .step-item.active .step-num { background: var(--primary); color: #fff; border-color: var(--primary); }
        .step-item.done .step-num { background: rgba(67,233,123,0.2); color: #43e97b; border-color: rgba(67,233,123,0.4); }
        .step-label { font-size: 13px; font-weight: 600; color: var(--text-secondary); }
        .step-item.active .step-label { color: var(--primary-light); }
        .checkout-layout { display: grid; grid-template-columns: 1fr 340px; gap: 32px; align-items: start; }
        .checkout-step h3 { font-size: 18px; font-weight: 700; }
        .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
        .payment-options { display: flex; flex-direction: column; gap: 10px; }
        .payment-option {
          display: flex; align-items: center; gap: 14px; padding: 16px;
          background: var(--bg-glass); border: 1px solid var(--border); border-radius: var(--radius-sm);
          cursor: pointer; transition: var(--transition);
        }
        .payment-option:hover { border-color: var(--border-hover); }
        .payment-option.active { border-color: var(--primary); background: rgba(108,99,255,0.08); }
        .po-icon { width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; background: rgba(108,99,255,0.12); border-radius: 10px; color: var(--primary-light); }
        .po-label { font-weight: 600; font-size: 14px; }
        .po-desc { font-size: 12px; color: var(--text-muted); margin-top: 2px; }
        .po-radio { width: 18px; height: 18px; border-radius: 50%; border: 2px solid var(--border); margin-left: auto; transition: var(--transition); }
        .po-radio.checked { border-color: var(--primary); background: var(--primary); box-shadow: inset 0 0 0 3px var(--bg-card); }
        .review-items { display: flex; flex-direction: column; gap: 10px; }
        .review-item { display: flex; align-items: center; gap: 12px; padding: 10px; background: var(--bg-glass); border-radius: var(--radius-sm); }
        .ri-img { width: 48px; height: 48px; border-radius: 8px; object-fit: cover; }
        .ri-info { display: flex; flex-direction: column; flex: 1; }
        .ri-name { font-size: 13px; font-weight: 600; }
        .ri-qty { font-size: 12px; color: var(--text-muted); }
        .ri-price { font-weight: 700; font-family: 'Outfit'; }
        .checkout-summary { position: sticky; top: 80px; }
        .summary-row { display: flex; justify-content: space-between; font-size: 14px; color: var(--text-secondary); padding: 6px 0; }
        .summary-row.total { font-size: 20px; font-weight: 800; color: var(--text-primary); font-family: 'Outfit'; }
        @media (max-width: 900px) {
          .checkout-layout { grid-template-columns: 1fr; }
          .steps-bar { flex-direction: column; }
          .form-grid { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}
