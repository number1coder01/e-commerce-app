import { useEffect, useState } from 'react';
import api from '../api/axios';
import { toast } from 'sonner';
import { ChevronDown, Check, Clock, Truck, ListChecks } from 'lucide-react';
import { Button } from '../components/ui/Button';

const STATUS_LABELS = {
  Placed: { label: 'Placed', color: 'bg-slate-100 text-slate-700' },
  Shipped: { label: 'Shipped', color: 'bg-blue-100 text-blue-700' },
  Delivered: { label: 'Delivered', color: 'bg-emerald-100 text-emerald-700' },
};

const AVAILABLE_STATUSES = ['Placed', 'Shipped', 'Delivered'];

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusLoading, setStatusLoading] = useState('');

  const loadOrders = async () => {
    setLoading(true);
    try {
      const response = await api.get('/order/admin/all');
      setOrders(response.data);
    } catch (err) {
      toast.error('Unable to load orders');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const updateStatus = async (orderId, status) => {
    setStatusLoading(orderId);
    try {
      await api.patch(`/order/admin/status/${orderId}`, { status });
      toast.success('Order status updated');
      await loadOrders();
    } catch (err) {
      toast.error('Failed to update order status');
    } finally {
      setStatusLoading('');
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Order Management</h1>
        <p className="mt-2 text-sm text-muted-foreground">Review orders and update statuses directly from the admin panel.</p>
      </div>

      <div className="overflow-x-auto rounded-3xl border bg-background shadow-sm">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-muted/50 text-xs uppercase tracking-wider text-muted-foreground">
            <tr>
              <th className="px-6 py-4">Order ID</th>
              <th className="px-6 py-4">Customer</th>
              <th className="px-6 py-4">Amount</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Placed</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-muted/30">
            {loading ? (
              <tr>
                <td colSpan="6" className="px-6 py-16 text-center text-muted-foreground">Loading orders...</td>
              </tr>
            ) : orders.length === 0 ? (
              <tr>
                <td colSpan="6" className="px-6 py-16 text-center text-muted-foreground">No orders found.</td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order._id} className="hover:bg-muted/30 transition-colors">
                  <td className="px-6 py-4 font-medium text-foreground">{order._id.slice(-8)}</td>
                  <td className="px-6 py-4 text-muted-foreground">{order.userId || 'Unknown'}</td>
                  <td className="px-6 py-4 font-bold text-foreground">${order.totalAmount?.toFixed(2) || '0.00'}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${STATUS_LABELS[order.status]?.color || 'bg-slate-100 text-slate-700'}`}>
                      {STATUS_LABELS[order.status]?.label || order.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-muted-foreground">{new Date(order.createdAt).toLocaleDateString()}</td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <div className="inline-flex gap-2">
                      {AVAILABLE_STATUSES.map((status) => (
                        <Button
                          key={status}
                          size="sm"
                          variant={order.status === status ? 'secondary' : 'ghost'}
                          disabled={order.status === status || statusLoading === order._id}
                          onClick={() => updateStatus(order._id, status)}
                        >
                          {status === 'Placed' && <Clock className="w-3.5 h-3.5 mr-1" />}
                          {status === 'Shipped' && <Truck className="w-3.5 h-3.5 mr-1" />}
                          {status === 'Delivered' && <Check className="w-3.5 h-3.5 mr-1" />}
                          {status}
                        </Button>
                      ))}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
