import { useState } from 'react';
import { api, ASSET_BASE } from '../api';
import { useAuth } from '../context/AuthContext';

const CATEGORIES = ['coffee', 'matcha', 'granola'];
const EMOJI_OPTIONS = ['☕', '🍵', '🥣', '🧃', '🎁', '🎋'];

export default function ProductFormModal({ product, onSave, onClose }) {
  const { token } = useAuth();
  const [form, setForm] = useState({
    name: product?.name || '',
    category: product?.category || 'coffee',
    description: product?.description || '',
    price: product?.price ?? '',
    image_emoji: product?.image_emoji || '☕',
    image_url: product?.image_url || '',
    stock_qty: product?.stock_qty ?? 0,
    in_stock: product?.in_stock === undefined ? true : !!product.in_stock,
  });
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const update = (key, value) => setForm(f => ({ ...f, [key]: value }));

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError('');
    setUploading(true);
    try {
      const { url } = await api.uploadImage(file, token);
      update('image_url', url);
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    const price = parseFloat(form.price);
    const stock_qty = parseInt(form.stock_qty, 10);

    if (!form.name.trim()) return setError('Name is required');
    if (isNaN(price) || price < 0) return setError('Price must be a valid non-negative number');
    if (isNaN(stock_qty) || stock_qty < 0) return setError('Stock quantity must be a valid non-negative number');

    setSaving(true);
    try {
      await onSave({
        name: form.name.trim(),
        category: form.category,
        description: form.description.trim(),
        price,
        image_emoji: form.image_emoji,
        image_url: form.image_url || null,
        stock_qty,
        in_stock: form.in_stock,
      });
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h3>{product ? 'Edit Product' : 'Add Product'}</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <label htmlFor="pname">Name</label>
            <input id="pname" required value={form.name} onChange={e => update('name', e.target.value)} />
          </div>

          <div className="form-row split-2">
            <div>
              <label htmlFor="pcategory">Category</label>
              <select id="pcategory" value={form.category} onChange={e => update('category', e.target.value)}>
                {CATEGORIES.map(c => <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="pemoji">Icon</label>
              <select id="pemoji" value={form.image_emoji} onChange={e => update('image_emoji', e.target.value)}>
                {EMOJI_OPTIONS.map(em => <option key={em} value={em}>{em}</option>)}
              </select>
            </div>
          </div>

          <div className="form-row">
            <label htmlFor="pdesc">Description</label>
            <textarea id="pdesc" value={form.description} onChange={e => update('description', e.target.value)} />
          </div>

          <div className="form-row">
            <label htmlFor="pimage">Product Photo</label>
            {form.image_url ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 10 }}>
                <img
                  src={`${ASSET_BASE}${form.image_url}`}
                  alt="Product preview"
                  style={{ width: 64, height: 64, objectFit: 'cover', borderRadius: 10, border: '1px solid rgba(201,168,119,0.2)' }}
                />
                <button type="button" className="btn small danger" onClick={() => update('image_url', '')}>
                  Remove Photo
                </button>
              </div>
            ) : (
              <div style={{ fontSize: 12, color: 'rgba(243,236,225,0.45)', marginBottom: 10 }}>
                No photo uploaded — the icon below will be shown instead.
              </div>
            )}
            <input id="pimage" type="file" accept="image/png,image/jpeg,image/webp,image/gif" onChange={handleFileChange} disabled={uploading} />
            {uploading && <div style={{ fontSize: 12, color: 'var(--gold-soft)', marginTop: 8 }}>Uploading…</div>}
          </div>

          <div className="form-row split-2">
            <div>
              <label htmlFor="pprice">Price (OMR)</label>
              <input id="pprice" type="number" step="0.001" min="0" required value={form.price} onChange={e => update('price', e.target.value)} />
            </div>
            <div>
              <label htmlFor="pstock">Stock Quantity</label>
              <input id="pstock" type="number" min="0" required value={form.stock_qty} onChange={e => update('stock_qty', e.target.value)} />
            </div>
          </div>

          <div className="checkbox-row">
            <input id="pinstock" type="checkbox" checked={form.in_stock} onChange={e => update('in_stock', e.target.checked)} />
            <label htmlFor="pinstock">Available for purchase (in stock)</label>
          </div>

          {error && <div className="form-msg error">{error}</div>}

          <div className="action-row">
            <button type="submit" className="btn filled" disabled={saving || uploading}>
              {saving ? 'Saving…' : 'Save Product'}
            </button>
            <button type="button" className="btn" onClick={onClose} disabled={saving}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}
