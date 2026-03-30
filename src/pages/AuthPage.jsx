import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Mail, Lock, User, Eye, EyeOff, ArrowRight, ShieldCheck } from 'lucide-react';

export default function AuthPage() {
  const { state, dispatch, toast } = useApp();
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [showPass, setShowPass] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const getPasswordStrength = (pass) => {
    let score = 0;
    if (pass.length >= 6) score++;
    if (pass.length >= 10) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;
    if (score <= 1) return { label: 'Weak', color: '#ff6584', percent: 20 };
    if (score <= 2) return { label: 'Fair', color: '#f7971e', percent: 40 };
    if (score <= 3) return { label: 'Good', color: '#fbbf24', percent: 60 };
    if (score <= 4) return { label: 'Strong', color: '#43e97b', percent: 80 };
    return { label: 'Very Strong', color: '#43e97b', percent: 100 };
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      dispatch({ type: 'CLEAR_LOGIN_ERROR' });
      dispatch({ type: 'LOGIN', payload: { email: form.email, password: form.password } });
      // Check after dispatch
      const found = state.users.find(u => u.email === form.email && u.password === form.password);
      if (found) {
        toast('Welcome back! 🎉', 'success');
        navigate('/');
      } else {
        toast('Invalid email or password', 'error');
      }
    } else {
      if (!form.name.trim()) { toast('Please enter your name', 'error'); return; }
      if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) { toast('Please enter a valid email', 'error'); return; }
      if (form.password.length < 6) { toast('Password must be at least 6 characters', 'error'); return; }
      if (form.password !== form.confirmPassword) { toast('Passwords do not match', 'error'); return; }
      if (state.users.find(u => u.email === form.email)) { toast('Email already registered. Please login.', 'error'); return; }
      dispatch({ type: 'REGISTER', payload: { name: form.name, email: form.email, password: form.password, isAdmin: form.email === 'admin@localmart.in' } });
      toast('Account created successfully! 🎉', 'success');
      navigate('/');
    }
  };

  const strength = getPasswordStrength(form.password);

  return (
    <div className="auth-page">
      <div className="auth-bg-orbs">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
      </div>
      <div className="auth-card">
        <div className="auth-header">
          <Link to="/" className="auth-logo">🛍️ <span className="gradient-text">LocalMart</span></Link>
          <h1>{isLogin ? 'Welcome Back' : 'Create Account'}</h1>
          <p>{isLogin ? 'Sign in to your account to continue' : 'Join us and start shopping local'}</p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {!isLogin && (
            <div className="auth-input-wrap">
              <User size={16} className="auth-input-icon" />
              <input className="input auth-input" name="name" placeholder="Full Name" value={form.name} onChange={handleChange} id="auth-name" />
            </div>
          )}
          <div className="auth-input-wrap">
            <Mail size={16} className="auth-input-icon" />
            <input className="input auth-input" name="email" type="email" placeholder="Email Address" value={form.email} onChange={handleChange} id="auth-email" />
          </div>
          <div className="auth-input-wrap">
            <Lock size={16} className="auth-input-icon" />
            <input className="input auth-input" name="password" type={showPass ? 'text' : 'password'} placeholder="Password" value={form.password} onChange={handleChange} id="auth-password" />
            <button type="button" className="auth-eye" onClick={() => setShowPass(s => !s)} id="toggle-pass">
              {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>

          {!isLogin && form.password && (
            <div className="pass-strength">
              <div className="pass-bar"><div className="pass-fill" style={{ width: `${strength.percent}%`, background: strength.color }} /></div>
              <span style={{ fontSize: '12px', color: strength.color, fontWeight: 600 }}>{strength.label}</span>
            </div>
          )}

          {!isLogin && (
            <div className="auth-input-wrap">
              <Lock size={16} className="auth-input-icon" />
              <input className="input auth-input" name="confirmPassword" type="password" placeholder="Confirm Password" value={form.confirmPassword} onChange={handleChange} id="auth-confirm" />
            </div>
          )}

          <button type="submit" className="btn btn-primary w-full" style={{ justifyContent: 'center', padding: '14px' }} id="auth-submit">
            {isLogin ? 'Sign In' : 'Create Account'} <ArrowRight size={16} />
          </button>
        </form>

        <div className="divider" />

        <p className="auth-switch">
          {isLogin ? "Don't have an account?" : "Already have an account?"}
          <button className="auth-switch-btn" onClick={() => { setIsLogin(!isLogin); setForm({ name: '', email: '', password: '', confirmPassword: '' }); }} id="auth-toggle">
            {isLogin ? 'Sign Up' : 'Sign In'}
          </button>
        </p>

        {isLogin && (
          <div className="auth-hint">
            <ShieldCheck size={14} />
            <span>Tip: Register with <strong>admin@localmart.in</strong> for admin access</span>
          </div>
        )}
      </div>

      <style>{`
        .auth-page {
          min-height: 100vh; display: flex; align-items: center; justify-content: center;
          padding: 24px; position: relative; overflow: hidden;
        }
        .auth-bg-orbs { position: absolute; inset: 0; }
        .auth-bg-orbs .orb-1 { width: 400px; height: 400px; background: var(--primary); position: absolute; top: -100px; right: -100px; border-radius: 50%; filter: blur(120px); opacity: 0.2; }
        .auth-bg-orbs .orb-2 { width: 300px; height: 300px; background: var(--secondary); position: absolute; bottom: -80px; left: -80px; border-radius: 50%; filter: blur(100px); opacity: 0.15; }
        .auth-card {
          position: relative; z-index: 1;
          width: 100%; max-width: 440px;
          background: var(--bg-card); border: 1px solid var(--border);
          border-radius: var(--radius); padding: 40px;
          box-shadow: var(--shadow-card);
          animation: scaleIn 0.3s ease;
        }
        .auth-header { text-align: center; margin-bottom: 28px; }
        .auth-logo { font-family: 'Outfit'; font-weight: 800; font-size: 20px; display: block; margin-bottom: 20px; }
        .auth-header h1 { font-size: 24px; font-weight: 800; margin-bottom: 6px; }
        .auth-header p { font-size: 14px; color: var(--text-secondary); }
        .auth-form { display: flex; flex-direction: column; gap: 14px; }
        .auth-input-wrap { position: relative; }
        .auth-input-icon { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); color: var(--text-muted); }
        .auth-input { padding-left: 40px; padding-right: 40px; }
        .auth-eye { position: absolute; right: 12px; top: 50%; transform: translateY(-50%); background: none; border: none; color: var(--text-muted); cursor: pointer; }
        .pass-strength { display: flex; align-items: center; gap: 10px; }
        .pass-bar { flex: 1; height: 4px; background: var(--bg-glass); border-radius: 2px; overflow: hidden; }
        .pass-fill { height: 100%; border-radius: 2px; transition: all 0.3s; }
        .auth-switch { text-align: center; font-size: 14px; color: var(--text-secondary); }
        .auth-switch-btn { background: none; border: none; color: var(--primary-light); font-weight: 700; cursor: pointer; margin-left: 6px; font-size: 14px; }
        .auth-switch-btn:hover { text-decoration: underline; }
        .auth-hint {
          display: flex; align-items: center; gap: 8px; justify-content: center;
          margin-top: 16px; padding: 10px; background: rgba(108,99,255,0.08);
          border: 1px solid rgba(108,99,255,0.2); border-radius: var(--radius-sm);
          font-size: 12px; color: var(--text-secondary);
        }
      `}</style>
    </div>
  );
}
