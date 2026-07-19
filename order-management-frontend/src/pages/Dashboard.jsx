import { useEffect, useState } from 'react';
import { fetchOrders } from '../api/ordersApi';
import OrdersTable from '../components/OrdersTable';
import StatusFilter from '../components/StatusFilter';

function Dashboard() {
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ total: 0, limit: 10 });

  async function loadOrders() {
    setLoading(true);
    setError('');

    try {
      const data = await fetchOrders({
        status: statusFilter,
        page,
        limit: pagination.limit,
      });
      setOrders(data.data);
      setPagination(data.pagination);
    } catch (err) {
      console.error(err);
      setError('Failed to load orders');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadOrders();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter, page]);

  const totalPages = Math.ceil(
    (pagination.total || 0) / (pagination.limit || 10)
  );

  return (
    <div style={{ padding: '1rem', fontFamily: 'sans-serif' }}>
      <h2>Orders Dashboard</h2>

      <div style={{ marginBottom: '1rem', display: 'flex', gap: '1rem' }}>
        <StatusFilter value={statusFilter} onChange={setStatusFilter} />
        <button onClick={loadOrders}>Refresh</button>
      </div>

      {loading && <p>Loading orders...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {!loading && !error && orders.length === 0 && <p>No orders found.</p>}

      {!loading && !error && orders.length > 0 && (
        <OrdersTable orders={orders} />
      )}

      <div style={{ marginTop: '1rem' }}>
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          disabled={page <= 1}
        >
          Previous
        </button>
        <span style={{ margin: '0 0.5rem' }}>
          Page {page} of {totalPages || 1}
        </span>
        <button
          onClick={() => setPage((p) => p + 1)}
          disabled={page >= totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Dashboard;