import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../api';

const STATUS_OPTIONS = ['pending', 'paid', 'delivered', 'cancelled'];
const PAYMENT_OPTIONS = ['unpaid', 'paid'];

export default function AdminOrders() {
  const { token } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [expanded, setExpanded] = useState(null);

  const load = () => {
    setLoading(true);
    api.allOrders(token)
      .then(({ orders }) => setOrders(orders))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(load, [token]);

  const handleUpdate = async (id, field, value) => {
    try {
      await api.updateOrder(id, { [field]: value }, token);
      load();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h1 className="page-title">Orders</h1>

      {error && <div className="form-msg error">{error}</div>}

      {loading ? (
        <div className="loading-state">Loading orders…</div>
      ) : orders.length === 0 ? (
        <div className="empty-state">No orders yet.</div>
      ) : (
        <table className="admin-table">
          <thead>
            <tr>
              <th>Order #</th>
              <th>Customer</th>
              <th>Date</th>
              <th>Total</th>
              <th>Status</th>
              <th>Payment</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {orders.map(order => (
              <>
                <tr key={order.id}>
                  <td>#{order.id}</td>
                  <td>{order.customer_name}<br /><span style={{ color: 'rgba(243,236,225,0.4)', fontSize: 12, direction: 'ltr', display: 'inline-block' }}>{order.customer_phone}</span></td>
                  <td>{new Date(order.created_at).toLocaleString()}</td>
                  <td>{order.total.toFixed(3)} OMR</td>
                  <td>
                    <select
                      value={order.status}
                      onChange={e => handleUpdate(order.id, 'status', e.target.value)}
                      style={{ width: 'auto', padding: '6px 10px', fontSize: 12 }}
                    >
                      {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                  <td>
                    <select
                      value={order.payment_status}
                      onChange={e => handleUpdate(order.id, 'payment_status', e.target.value)}
                      style={{ width: 'auto', padding: '6px 10px', fontSize: 12 }}
                    >
                      {PAYMENT_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                  <td>
                    <button className="btn small" onClick={() => setExpanded(expanded === order.id ? null : order.id)}>
                      {expanded === order.id ? 'Hide' : 'Items'}
                    </button>
                  </td>
                </tr>
                {expanded === order.id && (
                  <tr>
                    <td colSpan={7} style={{ background: 'rgba(201,168,119,0.03)' }}>
                      <strong style={{ color: 'var(--gold)' }}>Delivery:</strong> {order.customer_location}
                      <ul style={{ marginTop: 10, marginLeft: 20 }}>
                        {order.items.map(item => (
                          <li key={item.id} style={{ marginBottom: 4 }}>
                            {item.product_name} &times; {item.quantity} — {(item.price * item.quantity).toFixed(3)} OMR
                          </li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                )}
              </>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
