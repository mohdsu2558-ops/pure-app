import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../api';

const STATUS_LABELS = {
  pending: 'Pending',
  paid: 'Paid',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
};

export default function Account() {
  const { user, token } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Change password state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [pwError, setPwError] = useState('');
  const [pwSuccess, setPwSuccess] = useState('');
  const [pwSaving, setPwSaving] = useState(false);

  useEffect(() => {
    if (!token) return;
    api.myOrders(token)
      .then(({ orders }) => setOrders(orders))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [token]);

  const handleChangePassword = async (e) => {
    e.preventDefault();
    setPwError('');
    setPwSuccess('');

    if (newPassword.length < 6) {
      return setPwError('New password must be at least 6 characters');
    }
    if (newPassword !== confirmPassword) {
      return setPwError('New password and confirmation do not match');
    }

    setPwSaving(true);
    try {
      await api.changePassword({ currentPassword, newPassword }, token);
      setPwSuccess('Your password has been updated.');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      setPwError(err.message);
    } finally {
      setPwSaving(false);
    }
  };

  return (
    <div className="section">
      <div className="container">
        <header className="page-header" style={{ paddingTop: 0 }}>
          <div className="eyebrow" style={{ display: 'flex', justifyContent: 'center' }}>My Account</div>
          <h1 className="page-title">Hello, <span className="accent">{user?.name}</span></h1>
          <p className="page-lead center">{user?.email}</p>
        </header>

        <h3 style={{ fontFamily: 'var(--display)', fontWeight: 400, marginBottom: 16 }}>Order History</h3>

        {loading && <div className="loading-state">Loading your orders…</div>}
        {error && <div className="form-msg error">{error}</div>}

        {!loading && !error && (
          orders.length === 0 ? (
            <div className="empty-state">You haven't placed any orders yet.</div>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Order #</th>
                  <th>Date</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Payment</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(order => (
                  <tr key={order.id}>
                    <td>#{order.id}</td>
                    <td>{new Date(order.created_at).toLocaleDateString()}</td>
                    <td>{order.items.map(i => `${i.product_name} x${i.quantity}`).join(', ')}</td>
                    <td>{order.total.toFixed(3)} OMR</td>
                    <td><span className={`badge ${order.status}`}>{STATUS_LABELS[order.status]}</span></td>
                    <td><span className={`badge ${order.payment_status}`}>{order.payment_status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )
        )}

        <div style={{ marginTop: 64, maxWidth: 480 }}>
          <h3 style={{ fontFamily: 'var(--display)', fontWeight: 400, marginBottom: 16 }}>Change Password</h3>
          <form onSubmit={handleChangePassword}>
            <div className="form-row">
              <label htmlFor="currentPassword">Current Password</label>
              <input
                id="currentPassword"
                type="password"
                required
                value={currentPassword}
                onChange={e => setCurrentPassword(e.target.value)}
              />
            </div>
            <div className="form-row">
              <label htmlFor="newPassword">New Password</label>
              <input
                id="newPassword"
                type="password"
                required
                minLength={6}
                value={newPassword}
                onChange={e => setNewPassword(e.target.value)}
              />
            </div>
            <div className="form-row">
              <label htmlFor="confirmPassword">Confirm New Password</label>
              <input
                id="confirmPassword"
                type="password"
                required
                minLength={6}
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
              />
            </div>

            {pwError && <div className="form-msg error">{pwError}</div>}
            {pwSuccess && <div className="form-msg success">{pwSuccess}</div>}

            <button type="submit" className="btn filled" disabled={pwSaving}>
              {pwSaving ? 'Updating…' : 'Update Password'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
