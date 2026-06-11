import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { api, ASSET_BASE } from '../api';
import ProductFormModal from './ProductFormModal';

export default function AdminProducts() {
  const { token } = useAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(null); // product object or 'new' or null
  const [confirmDelete, setConfirmDelete] = useState(null);

  const load = () => {
    setLoading(true);
    api.getProducts()
      .then(({ products }) => setProducts(products))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleSave = async (data) => {
    if (editing && editing !== 'new') {
      await api.updateProduct(editing.id, data, token);
    } else {
      await api.createProduct(data, token);
    }
    setEditing(null);
    load();
  };

  const handleToggleStock = async (product) => {
    try {
      await api.toggleStock(product.id, !product.in_stock, token);
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.deleteProduct(id, token);
      setConfirmDelete(null);
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <div className="admin-header-row">
        <h1 className="page-title" style={{ marginBottom: 0 }}>Products</h1>
        <button className="btn filled" onClick={() => setEditing('new')}>+ Add Product</button>
      </div>

      {error && <div className="form-msg error">{error}</div>}

      {loading ? (
        <div className="loading-state">Loading products…</div>
      ) : (
        <table className="admin-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock Qty</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    {p.image_url ? (
                      <img
                        src={`${ASSET_BASE}${p.image_url}`}
                        alt={p.name}
                        style={{ width: 36, height: 36, objectFit: 'cover', borderRadius: 6 }}
                      />
                    ) : (
                      <span style={{ fontSize: 20 }}>{p.image_emoji}</span>
                    )}
                    {p.name}
                  </div>
                </td>
                <td style={{ textTransform: 'capitalize' }}>{p.category}</td>
                <td>{p.price.toFixed(3)} OMR</td>
                <td>{p.stock_qty}</td>
                <td>
                  <span className={`badge ${p.in_stock && p.stock_qty > 0 ? 'in-stock' : 'out-stock'}`}>
                    {p.in_stock && p.stock_qty > 0 ? 'In Stock' : 'Out of Stock'}
                  </span>
                </td>
                <td>
                  <div className="action-row">
                    <button className="btn small" onClick={() => setEditing(p)}>Edit</button>
                    <button className="btn small" onClick={() => handleToggleStock(p)}>
                      {p.in_stock ? 'Mark Out' : 'Mark In'}
                    </button>
                    <button className="btn small danger" onClick={() => setConfirmDelete(p)}>Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {editing && (
        <ProductFormModal
          product={editing === 'new' ? null : editing}
          onSave={handleSave}
          onClose={() => setEditing(null)}
        />
      )}

      {confirmDelete && (
        <div className="modal-overlay" onClick={() => setConfirmDelete(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <h3>Delete "{confirmDelete.name}"?</h3>
            <p style={{ color: 'rgba(243,236,225,0.6)', marginBottom: 24 }}>
              This will permanently remove the product from the shop. This can't be undone.
            </p>
            <div className="action-row">
              <button className="btn danger" onClick={() => handleDelete(confirmDelete.id)}>Delete</button>
              <button className="btn" onClick={() => setConfirmDelete(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
