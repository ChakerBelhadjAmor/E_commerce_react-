import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';

export default function CartDrawer() {
  const { items, drawerOpen, closeDrawer, updateItem, removeItem, total, loading } = useCartStore();
  const user = useAuthStore((s) => s.user);
  const navigate = useNavigate();

  const goToCart = () => {
    closeDrawer();
    if (!user) {
      navigate('/login');
    } else {
      navigate('/cart');
    }
  };

  return (
    <>
      {drawerOpen && (
        <div className="fixed inset-0 bg-black/60 z-50" onClick={closeDrawer} />
      )}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-dark-gray z-50 transform transition-transform duration-300 ${
          drawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 border-b border-medium-gray">
            <h2 className="font-serif text-xl text-cream">Shopping Bag</h2>
            <button onClick={closeDrawer} className="text-cream/60 hover:text-cream transition-colors">
              <X size={24} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-cream/40">
                <ShoppingBag size={48} className="mb-4" />
                <p>Your bag is empty</p>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-4 bg-medium-gray/50 rounded-lg p-3 animate-fade-in">
                    <img
                      src={item.image_url}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded-md"
                    />
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium text-cream truncate">{item.name}</h3>
                      <p className="text-gold text-sm mt-1">${item.price.toFixed(2)}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => item.quantity > 1 && updateItem(item.id, item.quantity - 1)}
                          className="w-6 h-6 flex items-center justify-center bg-light-gray rounded text-cream/60 hover:text-cream"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="text-sm w-6 text-center">{item.quantity}</span>
                        <button
                          onClick={() => updateItem(item.id, item.quantity + 1)}
                          className="w-6 h-6 flex items-center justify-center bg-light-gray rounded text-cream/60 hover:text-cream"
                        >
                          <Plus size={12} />
                        </button>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="ml-auto text-cream/40 hover:text-red-400 transition-colors"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {items.length > 0 && (
            <div className="border-t border-medium-gray p-6 space-y-4">
              <div className="flex justify-between text-cream">
                <span>Subtotal</span>
                <span className="font-serif text-lg">${total().toFixed(2)}</span>
              </div>
              <button
                onClick={goToCart}
                className="w-full bg-gold text-charcoal py-3 rounded-full font-medium hover:bg-gold-light transition-colors"
              >
                View Cart & Checkout
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
