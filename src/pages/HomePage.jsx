import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';
import {
  ArrowRight, ShoppingBag, Shield, Truck, Star, Users,
  Sparkles, ChevronRight, Zap, Award, TrendingUp,
} from 'lucide-react';

export default function HomePage() {
  const [visibleCat, setVisibleCat] = useState('all');
  const featured = products.filter(p => p.isFeatured);
  const newArrivals = products.filter(p => p.isNew);
  const bestSellers = [...products].sort((a, b) => b.sold - a.sold).slice(0, 4);

  const stats = [
    { num: '500+', label: 'Local Sellers', icon: <Users size={22} /> },
    { num: '10K+', label: 'Products', icon: <ShoppingBag size={22} /> },
    { num: '50K+', label: 'Happy Customers', icon: <Star size={22} /> },
    { num: '99%', label: 'Satisfaction Rate', icon: <Award size={22} /> },
  ];

  const features = [
    { icon: <Shield size={28} />, title: 'Secure Payments', desc: 'All transactions encrypted with SSL. We support UPI, Cards & COD.' },
    { icon: <Truck size={28} />, title: 'Fast Delivery', desc: 'Get your orders delivered in 3-7 days. Express delivery available.' },
    { icon: <Sparkles size={28} />, title: 'Quality Assured', desc: 'Every product is quality-checked. Hassle-free 7-day returns.' },
    { icon: <Zap size={28} />, title: 'Support Local', desc: 'Directly support artisans and small businesses in your community.' },
  ];

  return (
    <div className="home-page">
      {/* ── HERO ── */}
      <section className="hero-section">
        <div className="hero-bg-orbs">
          <div className="orb orb-1" />
          <div className="orb orb-2" />
          <div className="orb orb-3" />
        </div>
        <div className="container hero-content">
          <div className="hero-text">
            <span className="section-tag"><Sparkles size={14} /> Smart E-Commerce Platform</span>
            <h1 className="hero-title">
              Discover <span className="gradient-text">Local Treasures</span> Delivered to Your Door
            </h1>
            <p className="hero-desc">
              Empowering local businesses with a modern digital storefront. Browse handcrafted goods,
              artisan food, and unique products from verified local sellers near you.
            </p>
            <div className="hero-actions">
              <Link to="/products" className="btn btn-primary btn-lg" id="hero-shop-btn">
                <ShoppingBag size={18} /> Start Shopping <ArrowRight size={16} />
              </Link>
              <Link to="/support" className="btn btn-secondary btn-lg" id="hero-learn-btn">
                Learn More
              </Link>
            </div>
            <div className="hero-trust">
              <div className="hero-avatars">
                {['🧑','👩','👨','👩‍🦰','🧔'].map((e, i) => (
                  <span key={i} className="hero-avatar" style={{ animationDelay: `${i * 0.1}s` }}>{e}</span>
                ))}
              </div>
              <div>
                <p className="hero-trust-num">50,000+</p>
                <p className="hero-trust-label">Happy customers across India</p>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-card-stack">
              {featured.slice(0, 3).map((p, i) => (
                <div key={p.id} className="hero-float-card" style={{ '--i': i }}>
                  <img src={p.images[0]} alt={p.name} />
                  <div className="hfc-info">
                    <span className="hfc-name">{p.name}</span>
                    <span className="hfc-price">₹{p.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <section className="stats-bar">
        <div className="container stats-grid">
          {stats.map((s, i) => (
            <div key={i} className="stat-item">
              <div className="stat-icon">{s.icon}</div>
              <div>
                <p className="stat-num">{s.num}</p>
                <p className="stat-label">{s.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CATEGORIES ── */}
      <section className="section-categories">
        <div className="container">
          <div className="text-center">
            <span className="section-tag"><TrendingUp size={14} /> Browse Categories</span>
            <h2 className="section-title">Shop By Category</h2>
            <p className="section-sub" style={{ margin: '12px auto 0' }}>Discover products from diverse local categories</p>
          </div>
          <div className="cat-grid">
            {categories.filter(c => c.id !== 'all').map(cat => (
              <Link key={cat.id} to={`/products?cat=${cat.id}`} className="cat-card" id={`cat-${cat.id}`}>
                <span className="cat-emoji">{cat.icon}</span>
                <span className="cat-name">{cat.name}</span>
                <span className="cat-count">{products.filter(p => p.category === cat.id).length} items</span>
                <ChevronRight size={16} className="cat-arrow" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ── */}
      <section className="section-products">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-tag"><Star size={14} /> Curated Selection</span>
              <h2 className="section-title">Featured Products</h2>
            </div>
            <Link to="/products" className="btn btn-secondary btn-sm" id="view-all-featured">View All <ArrowRight size={14} /></Link>
          </div>
          <div className="products-grid">
            {featured.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* ── BEST SELLERS ── */}
      <section className="section-products">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="section-tag"><TrendingUp size={14} /> Most Popular</span>
              <h2 className="section-title">Best Sellers</h2>
            </div>
            <Link to="/products?sort=popular" className="btn btn-secondary btn-sm" id="view-all-best">View All <ArrowRight size={14} /></Link>
          </div>
          <div className="products-grid">
            {bestSellers.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* ── NEW ARRIVALS ── */}
      {newArrivals.length > 0 && (
        <section className="section-products">
          <div className="container">
            <div className="section-header">
              <div>
                <span className="section-tag"><Zap size={14} /> Just In</span>
                <h2 className="section-title">New Arrivals</h2>
              </div>
              <Link to="/products?sort=newest" className="btn btn-secondary btn-sm" id="view-all-new">View All <ArrowRight size={14} /></Link>
            </div>
            <div className="products-grid">
              {newArrivals.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </section>
      )}

      {/* ── WHY US ── */}
      <section className="section-features">
        <div className="container">
          <div className="text-center">
            <span className="section-tag"><Award size={14} /> Why LocalMart</span>
            <h2 className="section-title">Built for Your Trust</h2>
            <p className="section-sub" style={{ margin: '12px auto 0' }}>Every feature designed to give you the best shopping experience</p>
          </div>
          <div className="features-grid">
            {features.map((f, i) => (
              <div key={i} className="feature-card card">
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-card">
            <div className="cta-orb" />
            <h2>Ready to support local businesses?</h2>
            <p>Join thousands of customers who choose local, handmade, and sustainable products every day.</p>
            <Link to="/products" className="btn btn-primary btn-lg" id="cta-shop-btn"><ShoppingBag size={18} /> Shop Now</Link>
          </div>
        </div>
      </section>

      <style>{`
        .home-page { padding-top: 60px; }
        /* HERO */
        .hero-section { position: relative; overflow: hidden; padding: 80px 0 60px; min-height: 600px; display: flex; align-items: center; }
        .hero-bg-orbs { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
        .orb { position: absolute; border-radius: 50%; filter: blur(100px); opacity: 0.25; }
        .orb-1 { width: 500px; height: 500px; background: var(--primary); top: -100px; left: -100px; animation: float 8s ease-in-out infinite; }
        .orb-2 { width: 400px; height: 400px; background: var(--secondary); bottom: -50px; right: -50px; animation: float 10s ease-in-out infinite reverse; }
        .orb-3 { width: 300px; height: 300px; background: var(--accent); top: 50%; left: 50%; animation: float 12s ease-in-out infinite; }
        @keyframes float { 0%,100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-30px) scale(1.05); } }
        .hero-content { display: grid; grid-template-columns: 1.1fr 0.9fr; gap: 48px; align-items: center; position: relative; z-index: 1; }
        .hero-text { display: flex; flex-direction: column; gap: 20px; }
        .hero-title { font-size: clamp(36px, 5vw, 56px); font-weight: 900; line-height: 1.1; }
        .hero-desc { font-size: 17px; color: var(--text-secondary); line-height: 1.7; max-width: 520px; }
        .hero-actions { display: flex; gap: 16px; flex-wrap: wrap; }
        .btn-lg { padding: 14px 28px; font-size: 16px; }
        .hero-trust { display: flex; align-items: center; gap: 16px; margin-top: 12px; }
        .hero-avatars { display: flex; }
        .hero-avatar { width: 36px; height: 36px; background: var(--bg-card-2); border: 2px solid var(--bg-dark); border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 18px; margin-left: -8px; animation: fadeIn 0.4s ease both; }
        .hero-avatar:first-child { margin-left: 0; }
        .hero-trust-num { font-weight: 800; font-size: 16px; font-family: 'Outfit', sans-serif; }
        .hero-trust-label { font-size: 13px; color: var(--text-muted); }
        .hero-visual { display: flex; align-items: center; justify-content: center; }
        .hero-card-stack { position: relative; width: 340px; height: 380px; }
        .hero-float-card {
          position: absolute;
          width: 240px;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius);
          overflow: hidden;
          box-shadow: var(--shadow-card);
          animation: floatCard 6s ease-in-out infinite;
          animation-delay: calc(var(--i) * 0.5s);
        }
        .hero-float-card:nth-child(1) { top: 0; left: 0; z-index: 3; }
        .hero-float-card:nth-child(2) { top: 60px; left: 80px; z-index: 2; opacity: 0.85; }
        .hero-float-card:nth-child(3) { top: 120px; left: 40px; z-index: 1; opacity: 0.7; }
        @keyframes floatCard { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-12px); } }
        .hero-float-card img { width: 100%; aspect-ratio: 4/3; object-fit: cover; }
        .hfc-info { padding: 10px 14px; display: flex; justify-content: space-between; align-items: center; }
        .hfc-name { font-size: 13px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 140px; }
        .hfc-price { font-size: 14px; font-weight: 800; color: var(--primary-light); font-family: 'Outfit'; }

        /* STATS */
        .stats-bar { padding: 40px 0; background: var(--bg-card); border-top: 1px solid var(--border); border-bottom: 1px solid var(--border); }
        .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; }
        .stat-item { display: flex; align-items: center; gap: 16px; justify-content: center; }
        .stat-icon { width: 48px; height: 48px; display: flex; align-items: center; justify-content: center; background: rgba(108,99,255,0.12); border-radius: 14px; color: var(--primary-light); }
        .stat-num { font-size: 24px; font-weight: 800; font-family: 'Outfit'; }
        .stat-label { font-size: 13px; color: var(--text-secondary); }

        /* CATEGORIES */
        .section-categories { padding: 80px 0; }
        .cat-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 16px; margin-top: 40px; }
        .cat-card {
          display: flex; flex-direction: column; align-items: center; gap: 8px;
          padding: 28px 20px; background: var(--bg-card); border: 1px solid var(--border);
          border-radius: var(--radius); transition: var(--transition); position: relative; overflow: hidden;
        }
        .cat-card:hover { border-color: var(--border-hover); transform: translateY(-4px); box-shadow: var(--shadow-glow); }
        .cat-emoji { font-size: 36px; }
        .cat-name { font-size: 14px; font-weight: 600; }
        .cat-count { font-size: 12px; color: var(--text-muted); }
        .cat-arrow { position: absolute; top: 12px; right: 12px; color: var(--text-muted); transition: var(--transition); }
        .cat-card:hover .cat-arrow { color: var(--primary-light); transform: translateX(4px); }

        /* PRODUCTS GRID */
        .section-products { padding: 60px 0; }
        .section-header { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 32px; }
        .products-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 24px; }

        /* FEATURES */
        .section-features { padding: 80px 0; }
        .features-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 24px; margin-top: 40px; }
        .feature-card { padding: 32px; display: flex; flex-direction: column; gap: 12px; }
        .feature-icon { width: 56px; height: 56px; border-radius: 16px; background: linear-gradient(135deg, rgba(108,99,255,0.2), rgba(255,101,132,0.1)); display: flex; align-items: center; justify-content: center; color: var(--primary-light); }
        .feature-card h3 { font-size: 18px; font-weight: 700; }
        .feature-card p { font-size: 14px; color: var(--text-secondary); line-height: 1.6; }

        /* CTA */
        .cta-section { padding: 40px 0 80px; }
        .cta-card {
          position: relative; overflow: hidden;
          background: linear-gradient(135deg, rgba(108,99,255,0.12), rgba(255,101,132,0.08));
          border: 1px solid rgba(108,99,255,0.3);
          border-radius: var(--radius);
          padding: 64px 48px;
          text-align: center;
          display: flex; flex-direction: column; align-items: center; gap: 16px;
        }
        .cta-orb { position: absolute; width: 300px; height: 300px; background: var(--primary); border-radius: 50%; filter: blur(120px); opacity: 0.15; top: -80px; right: -80px; }
        .cta-card h2 { font-size: 32px; font-weight: 800; position: relative; z-index: 1; }
        .cta-card p { font-size: 16px; color: var(--text-secondary); max-width: 480px; position: relative; z-index: 1; }

        @media (max-width: 900px) {
          .hero-content { grid-template-columns: 1fr; }
          .hero-visual { display: none; }
          .stats-grid { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 600px) {
          .stats-grid { grid-template-columns: 1fr; }
          .hero-section { padding: 40px 0; }
        }
      `}</style>
    </div>
  );
}
