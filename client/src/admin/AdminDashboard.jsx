import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../api';

export default function AdminDashboard() {
  const { token } = useAuth();
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.getProducts(), api.allOrders(token)])
      .then(([p, o]) => {
        setProducts(p.products);
        setOrders(o.orders);
      })
      .finally(() => setLoading(false));
  }, [token]);

  if (loading) return <div className="loading-state">Loading dashboard…</div>;

  const outOfStock = products.filter(p => !p.in_stock || p.stock_qty <= 0);
  const pendingOrders = orders.filter(o => o.status === 'pending');
  const revenue = orders.reduce((sum, o) => sum + (o.payment_status === 'paid' ? o.total : 0), 0);

  return (
    <div>
      <h1 className="page-title">Dashboard</h1>

      <div className="product-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)', marginBottom: 40 }}>
        <div className="product-card">
          <div className="category-tag">Total Products</div>
          <h4 style={{ fontSize: 32, color: 'var(--gold)' }}>{products.length}</h4>
        </div>
        <div className="product-card">
          <div className="category-tag">Out of Stock</div>
          <h4 style={{ fontSize: 32, color: 'var(--danger)' }}>{outOfStock.length}</h4>
        </div>
        <div className="product-card">
          <div className="category-tag">Pending Orders</div>
          <h4 style={{ fontSize: 32, color: 'var(--gold)' }}>{pendingOrders.length}</h4>
        </div>
        <div className="product-card">
          <div className="category-tag">Total Orders</div>
          <h4 style={{ fontSize: 32, color: 'var(--cream)' }}>{orders.length}</h4>
        </div>
      </div>

      <div className="action-row" style={{ marginBottom: 32 }}>
        <Link to="/admin/products" className="btn filled">Manage Products</Link>
        <Link to="/admin/orders" className="btn">Manage Orders</Link>
      </div>

      {outOfStock.length > 0 && (
        <>
          <h3 style={{ fontFamily: 'var(--display)', fontWeight: 400, marginBottom: 12 }}>Needs Attention</h3>
          <table className="admin-table">
            <thead><tr><th>Product</th><th>Category</th><th>Status</th></tr></thead>
            <tbody>
              {outOfStock.map(p => (
                <tr key={p.id}>
                  <td>{p.image_emoji} {p.name}</td>
                  <td>{p.category}</td>
                  <td><span className="badge out-stock">Out of stock</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}
