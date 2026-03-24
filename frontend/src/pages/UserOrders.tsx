import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Package } from 'lucide-react';
import api from '../api/axios';
import { TableSkeleton } from '../components/Skeleton';

interface Order {
  id: number; status: string; total_amount: number; created_at: string; items: any[];
}

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-500/20 text-yellow-400',
  processing: 'bg-blue-500/20 text-blue-400',
  shipped: 'bg-purple-500/20 text-purple-400',
  delivered: 'bg-green-500/20 text-green-400',
  cancelled: 'bg-red-500/20 text-red-400',
};

export default function UserOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/orders').then((res) => {
      setOrders(res.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-6 py-10 animate-fade-in">
      <h1 className="font-serif text-3xl text-cream mb-8">My Orders</h1>

      {loading ? (
        <TableSkeleton />
      ) : orders.length === 0 ? (
        <div className="text-center py-16">
          <Package size={48} className="mx-auto text-cream/20 mb-4" />
          <p className="text-cream/40 mb-4">No orders yet</p>
          <Link to="/products" className="text-gold text-sm hover:text-gold-light">Start Shopping</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <Link
              key={order.id}
              to={`/account/orders/${order.id}`}
              className="block bg-dark-gray rounded-lg p-5 hover:bg-medium-gray/50 transition-colors"
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-cream font-medium">Order #{order.id}</p>
                  <p className="text-cream/40 text-sm">{new Date(order.created_at).toLocaleDateString()}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`text-xs px-3 py-1 rounded-full capitalize ${statusColors[order.status] || ''}`}>
                    {order.status}
                  </span>
                  <span className="font-serif text-gold">${Number(order.total_amount).toFixed(2)}</span>
                </div>
              </div>
              <div className="flex gap-2 mt-3 overflow-hidden">
                {order.items.slice(0, 4).map((item: any) => (
                  <img key={item.id} src={item.product_image} alt="" className="w-10 h-10 object-cover rounded" />
                ))}
                {order.items.length > 4 && (
                  <span className="w-10 h-10 bg-medium-gray rounded flex items-center justify-center text-cream/40 text-xs">
                    +{order.items.length - 4}
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
