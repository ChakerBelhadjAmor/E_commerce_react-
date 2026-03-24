import { create } from 'zustand';
import api from '../api/axios';
import toast from 'react-hot-toast';

interface CartItem {
  id: number;
  quantity: number;
  product_id: number;
  name: string;
  slug: string;
  price: number;
  image_url: string;
  stock_quantity: number;
}

interface CartState {
  items: CartItem[];
  loading: boolean;
  drawerOpen: boolean;
  toggleDrawer: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
  fetchCart: () => Promise<void>;
  addItem: (productId: number, quantity?: number) => Promise<void>;
  updateItem: (itemId: number, quantity: number) => Promise<void>;
  removeItem: (itemId: number) => Promise<void>;
  clearCart: () => Promise<void>;
  total: () => number;
  itemCount: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  loading: false,
  drawerOpen: false,

  toggleDrawer: () => set((s) => ({ drawerOpen: !s.drawerOpen })),
  openDrawer: () => set({ drawerOpen: true }),
  closeDrawer: () => set({ drawerOpen: false }),

  fetchCart: async () => {
    set({ loading: true });
    try {
      const { data } = await api.get('/cart');
      set({ items: data, loading: false });
    } catch {
      set({ loading: false });
    }
  },

  addItem: async (productId, quantity = 1) => {
    try {
      await api.post('/cart/items', { product_id: productId, quantity });
      await get().fetchCart();
      toast.success('Added to cart');
      get().openDrawer();
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Failed to add item');
    }
  },

  updateItem: async (itemId, quantity) => {
    try {
      await api.put(`/cart/items/${itemId}`, { quantity });
      await get().fetchCart();
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Failed to update item');
    }
  },

  removeItem: async (itemId) => {
    try {
      await api.delete(`/cart/items/${itemId}`);
      await get().fetchCart();
      toast.success('Item removed');
    } catch {
      toast.error('Failed to remove item');
    }
  },

  clearCart: async () => {
    try {
      await api.delete('/cart');
      set({ items: [] });
    } catch {
      toast.error('Failed to clear cart');
    }
  },

  total: () => get().items.reduce((sum, item) => sum + item.price * item.quantity, 0),
  itemCount: () => get().items.reduce((sum, item) => sum + item.quantity, 0),
}));
