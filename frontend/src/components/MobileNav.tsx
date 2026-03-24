import { Home, Search, ShoppingBag, User, LayoutGrid } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';

export default function MobileNav() {
  const location = useLocation();
  const itemCount = useCartStore((s) => s.itemCount);
  const user = useAuthStore((s) => s.user);
  const toggleDrawer = useCartStore((s) => s.toggleDrawer);

  const isActive = (path: string) => location.pathname === path;
  const cls = (path: string) =>
    `flex flex-col items-center gap-0.5 text-xs ${isActive(path) ? 'text-gold' : 'text-cream/50'}`;

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-dark-gray/95 backdrop-blur-md border-t border-medium-gray z-40">
      <div className="flex items-center justify-around py-2 px-4">
        <Link to="/" className={cls('/')}>
          <Home size={20} />
          <span>Home</span>
        </Link>
        <Link to="/products" className={cls('/products')}>
          <Search size={20} />
          <span>Shop</span>
        </Link>
        <button onClick={toggleDrawer} className="flex flex-col items-center gap-0.5 text-xs text-cream/50 relative">
          <ShoppingBag size={20} />
          {itemCount() > 0 && (
            <span className="absolute -top-1 right-1 bg-gold text-charcoal text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              {itemCount()}
            </span>
          )}
          <span>Bag</span>
        </button>
        {user?.role === 'admin' && (
          <Link to="/admin" className={cls('/admin')}>
            <LayoutGrid size={20} />
            <span>Admin</span>
          </Link>
        )}
        <Link to={user ? '/account/orders' : '/login'} className={cls(user ? '/account/orders' : '/login')}>
          <User size={20} />
          <span>{user ? 'Account' : 'Sign In'}</span>
        </Link>
      </div>
    </nav>
  );
}
