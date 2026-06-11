import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../api';
import ProductCard from '../components/ProductCard';

const CATEGORIES = [
  { key: 'all', label: 'All' },
  { key: 'coffee', label: 'Coffee' },
  { key: 'matcha', label: 'Matcha' },
  { key: 'granola', label: 'Granola' },
];

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || 'all';
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    setError('');
    api.getProducts()
      .then(({ products }) => setProducts(products))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const filtered = activeCategory === 'all'
    ? products
    : products.filter(p => p.category === activeCategory);

  return (
    <div className="section">
      <div className="container">
        <header className="page-header" style={{ paddingTop: 0 }}>
          <div className="eyebrow" style={{ display: 'flex', justifyContent: 'center' }}>The Menu</div>
          <h1 className="page-title">Coffee, <span className="accent-sage">Matcha</span> &amp; <span className="accent">Granola</span></h1>
          <p className="page-lead center">Sourced carefully, prepared with intention — pick your favorites and we'll bring them to you.</p>
        </header>

        <div className="filter-row" style={{ justifyContent: 'center' }}>
          {CATEGORIES.map(cat => (
            <button
              key={cat.key}
              className={`filter-pill ${activeCategory === cat.key ? 'active' : ''}`}
              onClick={() => setSearchParams(cat.key === 'all' ? {} : { category: cat.key })}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {loading && <div className="loading-state">Loading products…</div>}
        {error && <div className="form-msg error">{error}</div>}

        {!loading && !error && (
          filtered.length === 0 ? (
            <div className="empty-state">No products found in this category yet.</div>
          ) : (
            <div className="product-grid">
              {filtered.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )
        )}
      </div>
    </div>
  );
}
