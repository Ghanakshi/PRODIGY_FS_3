import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';
import { Search, SlidersHorizontal, X, ChevronDown } from 'lucide-react';

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchQ, setSearchQ] = useState(searchParams.get('q') || '');
  const [selectedCat, setSelectedCat] = useState(searchParams.get('cat') || 'all');
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'default');
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [ratingFilter, setRatingFilter] = useState(0);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    if (searchParams.get('q')) setSearchQ(searchParams.get('q'));
    if (searchParams.get('cat')) setSelectedCat(searchParams.get('cat'));
    if (searchParams.get('sort')) setSortBy(searchParams.get('sort'));
  }, [searchParams]);

  const filtered = useMemo(() => {
    let result = [...products];
    if (selectedCat !== 'all') result = result.filter(p => p.category === selectedCat);
    if (searchQ.trim()) {
      const q = searchQ.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.shop.toLowerCase().includes(q) ||
        p.tags.some(t => t.includes(q))
      );
    }
    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);
    if (ratingFilter > 0) result = result.filter(p => p.rating >= ratingFilter);
    switch (sortBy) {
      case 'low-high': result.sort((a, b) => a.price - b.price); break;
      case 'high-low': result.sort((a, b) => b.price - a.price); break;
      case 'popular': result.sort((a, b) => b.sold - a.sold); break;
      case 'newest': result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)); break;
      case 'rating': result.sort((a, b) => b.rating - a.rating); break;
      default: break;
    }
    return result;
  }, [selectedCat, searchQ, sortBy, priceRange, ratingFilter]);

  const clearFilters = () => {
    setSelectedCat('all');
    setSearchQ('');
    setSortBy('default');
    setPriceRange([0, 5000]);
    setRatingFilter(0);
    setSearchParams({});
  };

  const hasActiveFilters = selectedCat !== 'all' || searchQ || sortBy !== 'default' || ratingFilter > 0 || priceRange[0] > 0 || priceRange[1] < 5000;

  return (
    <div className="products-page">
      <div className="container">
        {/* Header */}
        <div className="pp-header">
          <div>
            <h1 className="section-title">Shop All Products</h1>
            <p className="section-sub">{filtered.length} products found</p>
          </div>
          <div className="pp-header-actions">
            <div className="pp-search-wrap">
              <Search size={16} className="pp-search-icon" />
              <input
                type="text"
                className="input pp-search"
                placeholder="Search products..."
                value={searchQ}
                onChange={e => setSearchQ(e.target.value)}
                id="products-search"
              />
              {searchQ && (
                <button className="pp-search-clear" onClick={() => setSearchQ('')}><X size={14} /></button>
              )}
            </div>
            <button className="btn btn-secondary btn-sm pp-filter-toggle" onClick={() => setShowFilters(f => !f)} id="filter-toggle-btn">
              <SlidersHorizontal size={15} /> Filters
            </button>
          </div>
        </div>

        <div className="pp-body">
          {/* Sidebar Filters */}
          <aside className={`pp-sidebar${showFilters ? ' open' : ''}`}>
            <div className="pp-sidebar-header">
              <h3>Filters</h3>
              {hasActiveFilters && <button className="btn btn-ghost btn-sm" onClick={clearFilters} id="clear-filters-btn">Clear All</button>}
              <button className="btn btn-ghost btn-icon pp-close-filters" onClick={() => setShowFilters(false)} id="close-filters-btn"><X size={18} /></button>
            </div>

            {/* Categories */}
            <div className="filter-group">
              <h4 className="filter-title">Category</h4>
              <div className="filter-cats">
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    className={`filter-cat-btn${selectedCat === cat.id ? ' active' : ''}`}
                    onClick={() => setSelectedCat(cat.id)}
                    id={`filter-cat-${cat.id}`}
                  >
                    <span>{cat.icon}</span> {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div className="filter-group">
              <h4 className="filter-title">Price Range</h4>
              <div className="price-inputs">
                <div className="input-group" style={{ flex: 1 }}>
                  <label className="input-label">Min</label>
                  <input
                    type="number"
                    className="input"
                    value={priceRange[0]}
                    onChange={e => setPriceRange([+e.target.value, priceRange[1]])}
                    id="price-min"
                  />
                </div>
                <span style={{ color: 'var(--text-muted)', paddingTop: '28px' }}>—</span>
                <div className="input-group" style={{ flex: 1 }}>
                  <label className="input-label">Max</label>
                  <input
                    type="number"
                    className="input"
                    value={priceRange[1]}
                    onChange={e => setPriceRange([priceRange[0], +e.target.value])}
                    id="price-max"
                  />
                </div>
              </div>
              <input
                type="range"
                min="0"
                max="5000"
                step="100"
                value={priceRange[1]}
                className="price-slider"
                onChange={e => setPriceRange([priceRange[0], +e.target.value])}
                id="price-slider"
              />
            </div>

            {/* Rating */}
            <div className="filter-group">
              <h4 className="filter-title">Minimum Rating</h4>
              <div className="rating-btns">
                {[0, 3, 3.5, 4, 4.5].map(r => (
                  <button
                    key={r}
                    className={`rating-btn${ratingFilter === r ? ' active' : ''}`}
                    onClick={() => setRatingFilter(r)}
                    id={`rating-btn-${r}`}
                  >
                    {r === 0 ? 'All' : `${r}+ ⭐`}
                  </button>
                ))}
              </div>
            </div>

            {/* Sort */}
            <div className="filter-group">
              <h4 className="filter-title">Sort By</h4>
              <select
                className="input pp-sort-select"
                value={sortBy}
                onChange={e => setSortBy(e.target.value)}
                id="sort-select"
              >
                <option value="default">Default</option>
                <option value="low-high">Price: Low → High</option>
                <option value="high-low">Price: High → Low</option>
                <option value="popular">Most Popular</option>
                <option value="newest">Newest First</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </aside>

          {/* Products Grid */}
          <main className="pp-main">
            {/* Active filter tags */}
            {hasActiveFilters && (
              <div className="active-filters">
                {selectedCat !== 'all' && (
                  <span className="filter-tag" onClick={() => setSelectedCat('all')}>
                    {categories.find(c => c.id === selectedCat)?.name} <X size={12} />
                  </span>
                )}
                {searchQ && (
                  <span className="filter-tag" onClick={() => setSearchQ('')}>
                    "{searchQ}" <X size={12} />
                  </span>
                )}
                {ratingFilter > 0 && (
                  <span className="filter-tag" onClick={() => setRatingFilter(0)}>
                    {ratingFilter}+ ⭐ <X size={12} />
                  </span>
                )}
              </div>
            )}

            {filtered.length === 0 ? (
              <div className="pp-empty">
                <span style={{ fontSize: '64px' }}>🔍</span>
                <h3>No products found</h3>
                <p>Try adjusting your search or filters</p>
                <button className="btn btn-primary" onClick={clearFilters}>Clear All Filters</button>
              </div>
            ) : (
              <div className="products-grid">
                {filtered.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            )}
          </main>
        </div>
      </div>

      <style>{`
        .products-page { padding: 100px 0 40px; }
        .pp-header { display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; flex-wrap: wrap; margin-bottom: 32px; }
        .pp-header-actions { display: flex; gap: 12px; align-items: center; }
        .pp-search-wrap { position: relative; }
        .pp-search-icon { position: absolute; left: 14px; top: 50%; transform: translateY(-50%); color: var(--text-muted); }
        .pp-search { padding-left: 40px; width: 280px; }
        .pp-search-clear { position: absolute; right: 12px; top: 50%; transform: translateY(-50%); background: none; border: none; color: var(--text-muted); cursor: pointer; }
        .pp-body { display: grid; grid-template-columns: 280px 1fr; gap: 32px; }
        .pp-sidebar {
          position: sticky; top: 80px; height: fit-content;
          background: var(--bg-card); border: 1px solid var(--border);
          border-radius: var(--radius); padding: 24px; display: flex;
          flex-direction: column; gap: 20px; max-height: calc(100vh - 100px); overflow-y: auto;
        }
        .pp-sidebar-header { display: flex; align-items: center; gap: 8px; }
        .pp-sidebar-header h3 { font-size: 18px; font-weight: 700; flex: 1; }
        .pp-close-filters { display: none; }
        .filter-group { display: flex; flex-direction: column; gap: 10px; }
        .filter-title { font-size: 13px; font-weight: 700; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.06em; }
        .filter-cats { display: flex; flex-direction: column; gap: 4px; }
        .filter-cat-btn {
          display: flex; align-items: center; gap: 8px; padding: 8px 12px;
          background: none; border: none; border-radius: var(--radius-sm);
          color: var(--text-secondary); font-size: 13px; font-weight: 500; cursor: pointer;
          transition: var(--transition); text-align: left;
        }
        .filter-cat-btn:hover { background: var(--bg-glass); color: var(--text-primary); }
        .filter-cat-btn.active { background: rgba(108,99,255,0.12); color: var(--primary-light); }
        .price-inputs { display: flex; gap: 8px; align-items: flex-end; }
        .price-inputs .input { font-size: 13px; padding: 8px 10px; }
        .price-slider { width: 100%; accent-color: var(--primary); margin-top: 8px; }
        .rating-btns { display: flex; flex-wrap: wrap; gap: 6px; }
        .rating-btn {
          padding: 6px 12px; background: var(--bg-glass); border: 1px solid var(--border);
          border-radius: 100px; color: var(--text-secondary); font-size: 12px; font-weight: 600;
          cursor: pointer; transition: var(--transition);
        }
        .rating-btn:hover { border-color: var(--primary); }
        .rating-btn.active { background: rgba(108,99,255,0.12); color: var(--primary-light); border-color: var(--primary); }
        .pp-sort-select { font-size: 13px; padding: 8px 12px; background: var(--bg-glass); color: var(--text-primary); cursor: pointer; }
        .pp-sort-select option { background: var(--bg-card); }
        .pp-main { min-height: 400px; }
        .active-filters { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 20px; }
        .filter-tag {
          display: flex; align-items: center; gap: 6px; padding: 6px 12px;
          background: rgba(108,99,255,0.1); border: 1px solid rgba(108,99,255,0.3);
          border-radius: 100px; font-size: 12px; font-weight: 600;
          color: var(--primary-light); cursor: pointer; transition: var(--transition);
        }
        .filter-tag:hover { background: rgba(108,99,255,0.2); }
        .pp-empty { display: flex; flex-direction: column; align-items: center; gap: 12px; padding: 80px 0; text-align: center; }
        .pp-empty h3 { font-size: 22px; }
        .pp-empty p { color: var(--text-secondary); }
        .pp-filter-toggle { display: none; }
        @media (max-width: 900px) {
          .pp-body { grid-template-columns: 1fr; }
          .pp-sidebar { display: none; position: fixed; top: 0; left: 0; right: 0; bottom: 0; z-index: 900; border-radius: 0; max-height: 100vh; }
          .pp-sidebar.open { display: flex; }
          .pp-close-filters { display: flex; }
          .pp-filter-toggle { display: flex; }
          .pp-search { width: 200px; }
        }
        @media (max-width: 600px) {
          .pp-header { flex-direction: column; align-items: flex-start; }
          .pp-search { width: 100%; }
        }
      `}</style>
    </div>
  );
}
