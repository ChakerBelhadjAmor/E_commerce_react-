import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CheckCircle, Package } from 'lucide-react';
import api from '../api/axios';

interface OrderItem {
  id: number; product_name: string; product_image: string; quantity: number; unit_price: number;
}
interface Order {
  id: number; status: string; total_amount: number; created_at: string; items: OrderItem[];
}

export default function OrderConfirmation() {
  const { id } = useParams();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/orders/${id}`).then((res) => {
      setOrder(res.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <div className="max-w-2xl mx-auto px-6 py-20"><div className="skeleton h-64 rounded-lg" /></div>;
  }

  if (!order) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-20 text-center text-cream/40">
        <p>Order not found</p>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-16 animate-fade-in text-center">
      <CheckCircle size={64} className="mx-auto text-green-400 mb-6" />
      <h1 className="font-serif text-3xl text-cream mb-2">Order Confirmed!</h1>
      <p className="text-cream/40 mb-8">Thank you for your purchase. Order #{order.id}</p>

      <div className="bg-dark-gray rounded-lg p-6 text-left mb-8">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-cream/60 text-sm">
            <Package size={16} />
            <span>Status: </span>
            <span className="text-gold capitalize">{order.status}</span>
          </div>
          <span className="text-cream/40 text-sm">{new Date(order.created_at).toLocaleDateString()}</span>
        </div>

        <div className="space-y-3 border-t border-medium-gray pt-4">
          {order.items.map((item) => (
            <div key={item.id} className="flex items-center gap-4">
              <img src={item.product_image} alt={item.product_name} className="w-12 h-12 object-cover rounded" />
              <div className="flex-1">
                <p className="text-cream text-sm">{item.product_name}</p>
                <p className="text-cream/40 text-xs">Qty: {item.quantity}</p>
              </div>
              <span className="text-cream text-sm">${(item.unit_price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>

        <div className="border-t border-medium-gray mt-4 pt-4 flex justify-between">
          <span className="text-cream font-medium">Total</span>
          <span className="font-serif text-xl text-gold">${Number(order.total_amount).toFixed(2)}</span>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link to="/account/orders" className="border border-cream/20 text-cream px-6 py-2.5 rounded-full hover:border-gold hover:text-gold transition-colors text-sm">
          View All Orders
        </Link>
        <Link to="/products" className="bg-gold text-charcoal px-6 py-2.5 rounded-full font-medium hover:bg-gold-light transition-colors text-sm">
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
