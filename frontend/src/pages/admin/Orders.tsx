import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import api from '../../api/axios';
import toast from 'react-hot-toast';
import { TableSkeleton } from '../../components/Skeleton';

interface Order {
  id: number; user_name: string; user_email: string; status: string;
  total_amount: number; created_at: string; items: any[];
}

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  processing: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  shipped: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  delivered: 'bg-green-500/20 text-green-400 border-green-500/30',
  cancelled: 'bg-red-500/20 text-red-400 border-red-500/30',
};

const statuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'];

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/orders').then((res) => {
      setOrders(res.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const updateStatus = async (orderId: number, status: string) => {
    try {
      await api.patch(`/orders/${orderId}/status`, { status });
      setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
      toast.success(`Order #${orderId} updated to ${status}`);
    } catch {
      toast.error('Failed to update order');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 animate-fade-in">
      <Link to="/admin" className="inline-flex items-center gap-2 text-cream/50 hover:text-gold mb-6 text-sm">
        <ArrowLeft size={16} /> Dashboard
      </Link>
      <h1 className="font-serif text-3xl text-cream mb-8">Manage Orders</h1>

      {loading ? (
        <TableSkeleton rows={8} />
      ) : orders.length === 0 ? (
        <p className="text-cream/40 text-center py-16">No orders yet</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-medium-gray text-cream/40">
                <th className="text-left py-3 px-4 font-medium">Order</th>
                <th className="text-left py-3 px-4 font-medium">Customer</th>
                <th className="text-left py-3 px-4 font-medium">Date</th>
                <th className="text-left py-3 px-4 font-medium">Total</th>
                <th className="text-left py-3 px-4 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-medium-gray/50">
              {orders.map((order) => (
                <tr key={order.id} className="hover:bg-dark-gray/50">
                  <td className="py-3 px-4 text-cream font-medium">#{order.id}</td>
                  <td className="py-3 px-4">
                    <p className="text-cream">{order.user_name}</p>
                    <p className="text-cream/40 text-xs">{order.user_email}</p>
                  </td>
                  <td className="py-3 px-4 text-cream/60">{new Date(order.created_at).toLocaleDateString()}</td>
                  <td className="py-3 px-4 text-gold font-serif">${Number(order.total_amount).toFixed(2)}</td>
                  <td className="py-3 px-4">
                    <select
                      value={order.status}
                      onChange={(e) => updateStatus(order.id, e.target.value)}
                      className={`text-xs px-3 py-1.5 rounded-full border focus:outline-none cursor-pointer ${statusColors[order.status] || ''}`}
                    >
                      {statuses.map((s) => (
                        <option key={s} value={s} className="bg-dark-gray text-cream">{s}</option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
