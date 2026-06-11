import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { ASSET_BASE } from '../api';

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);
  const outOfStock = !product.in_stock || product.stock_qty <= 0;

  return (
    <div className={`product-card ${product.category} ${outOfStock ? 'out-of-stock' : ''}`}>
      {product.image_url ? (
        <img
          className="product-photo"
          src={`${ASSET_BASE}${product.image_url}`}
          alt={product.name}
        />
      ) : (
        <div className="product-emoji">{product.image_emoji}</div>
      )}
      <div className="category-tag">{product.category}</div>
      <h4>{product.name}</h4>
      <p className="desc">{product.description}</p>
      <div className="price-row">
        <span className="price">{product.price.toFixed(3)} OMR</span>
        {outOfStock && <span className="stock-badge">Out of stock</span>}
      </div>

      {!outOfStock && (
        <div className="qty-row">
          <button className="qty-btn" onClick={() => setQty(q => Math.max(1, q - 1))} aria-label="Decrease quantity">−</button>
          <span className="qty-value">{qty}</span>
          <button className="qty-btn" onClick={() => setQty(q => Math.min(product.stock_qty, q + 1))} aria-label="Increase quantity">+</button>
        </div>
      )}

      <button
        className={`btn ${product.category === 'matcha' ? 'sage' : 'filled'} full`}
        disabled={outOfStock}
        onClick={() => addItem(product, qty)}
      >
        {outOfStock ? 'Unavailable' : 'Add to Basket'}
      </button>
    </div>
  );
}
