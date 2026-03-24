import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import api from '../api/axios';

interface OrderItem {
  id: number; product_name: string; product_image: string; product_slug: string;
  quantity: number; unit_price: number;
}
interface Order {
  id: number; status: string; total_amount: number; created_at: string; items: OrderItem[];
}

const statusColors: Record<string, string> = {
  pending: 'bg-yellow-500/20 text-yellow-400',
  processing: 'bg-blue-500/20 text-blue-400',
  shipped: 'bg-purple-500/20 text-purple-400',
  delivered: 'bg-green-500/20 text-green-400',
  cancelled: 'bg-red-500/20 text-red-400',
};

export default function OrderDetail() {
  const { id } = useParams();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/orders/${id}`).then((res) => {
      setOrder(res.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="max-w-3xl mx-auto px-6 py-10"><div className="skeleton h-64 rounded-lg" /></div>;
  if (!order) return <div className="max-w-3xl mx-auto px-6 py-20 text-center text-cream/40">Order not found</div>;

  return (
    <div className="max-w-3xl mx-auto px-6 py-10 animate-fade-in">
      <Link to="/account/orders" className="inline-flex items-center gap-2 text-cream/50 hover:text-gold mb-8 text-sm">
        <ArrowLeft size={16} /> Back to Orders
      </Link>

      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-serif text-3xl text-cream">Order #{order.id}</h1>
          <p className="text-cream/40 text-sm mt-1">{new Date(order.created_at).toLocaleDateString()}</p>
        </div>
        <span className={`text-sm px-4 py-1.5 rounded-full capitalize ${statusColors[order.status] || ''}`}>
          {order.status}
        </span>
      </div>

      <div className="bg-dark-gray rounded-lg divide-y divide-medium-gray">
        {order.items.map((item) => (
          <div key={item.id} className="flex items-center gap-4 p-4">
            <img src={item.product_image} alt={item.product_name} className="w-16 h-16 object-cover rounded" />
            <div className="flex-1">
              <Link to={`/products/${item.product_slug}`} className="text-cream text-sm hover:text-gold transition-colors">
                {item.product_name}
              </Link>
              <p className="text-cream/40 text-xs mt-1">Qty: {item.quantity} × ${Number(item.unit_price).toFixed(2)}</p>
            </div>
            <span className="text-cream font-medium">${(item.quantity * Number(item.unit_price)).toFixed(2)}</span>
          </div>
        ))}
        <div className="p-4 flex justify-between items-center">
          <span className="text-cream font-medium">Total</span>
          <span className="font-serif text-2xl text-gold">${Number(order.total_amount).toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}
