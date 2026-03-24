import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';
import api from '../api/axios';
import { useState } from 'react';
import toast from 'react-hot-toast';

export default function Cart() {
  const { items, updateItem, removeItem, total } = useCartStore();
  const user = useAuthStore((s) => s.user);
  const navigate = useNavigate();
  const [placing, setPlacing] = useState(false);

  const placeOrder = async () => {
    if (!user) { navigate('/login'); return; }
    setPlacing(true);
    try {
      const { data } = await api.post('/orders');
      toast.success('Order placed successfully!');
      await useCartStore.getState().fetchCart();
      navigate(`/order-confirmation/${data.id}`);
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Failed to place order');
    }
    setPlacing(false);
  };

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20 text-center animate-fade-in">
        <ShoppingBag size={64} className="mx-auto text-cream/20 mb-6" />
        <h1 className="font-serif text-3xl text-cream mb-4">Your Cart is Empty</h1>
        <p className="text-cream/40 mb-8">Discover our curated collection of premium products.</p>
        <Link to="/products" className="bg-gold text-charcoal px-8 py-3 rounded-full font-medium hover:bg-gold-light transition-colors">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-10 animate-fade-in">
      <Link to="/products" className="inline-flex items-center gap-2 text-cream/50 hover:text-gold mb-8 text-sm transition-colors">
        <ArrowLeft size={16} /> Continue Shopping
      </Link>

      <h1 className="font-serif text-3xl text-cream mb-8">Shopping Cart</h1>

      <div className="space-y-4 mb-8">
        {items.map((item) => (
          <div key={item.id} className="flex gap-4 bg-dark-gray rounded-lg p-4">
            <img src={item.image_url} alt={item.name} className="w-24 h-24 object-cover rounded-md" />
            <div className="flex-1 min-w-0">
              <Link to={`/products/${item.slug}`} className="text-cream font-medium hover:text-gold transition-colors">
                {item.name}
              </Link>
              <p className="text-gold font-serif text-lg mt-1">${item.price.toFixed(2)}</p>
              <div className="flex items-center gap-3 mt-3">
                <div className="flex items-center bg-medium-gray rounded-full">
                  <button onClick={() => item.quantity > 1 && updateItem(item.id, item.quantity - 1)} className="p-2 text-cream/60 hover:text-cream">
                    <Minus size={14} />
                  </button>
                  <span className="w-8 text-center text-sm">{item.quantity}</span>
                  <button onClick={() => updateItem(item.id, item.quantity + 1)} className="p-2 text-cream/60 hover:text-cream">
                    <Plus size={14} />
                  </button>
                </div>
                <span className="text-cream/40 text-sm ml-auto">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
                <button onClick={() => removeItem(item.id)} className="text-cream/30 hover:text-red-400 transition-colors">
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-dark-gray rounded-lg p-6">
        <div className="flex justify-between text-cream mb-2">
          <span>Subtotal</span>
          <span className="font-serif text-xl">${total().toFixed(2)}</span>
        </div>
        <p className="text-cream/30 text-xs mb-6">Shipping calculated at checkout</p>
        <button
          onClick={placeOrder}
          disabled={placing}
          className="w-full bg-gold text-charcoal py-3.5 rounded-full font-medium hover:bg-gold-light transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {placing ? (
            <span className="w-5 h-5 border-2 border-charcoal/30 border-t-charcoal rounded-full animate-spin" />
          ) : (
            'Place Order'
          )}
        </button>
      </div>
    </div>
  );
}
