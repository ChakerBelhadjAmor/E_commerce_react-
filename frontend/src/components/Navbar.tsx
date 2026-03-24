import { Link } from 'react-router-dom';
import { ShoppingBag, User, LogOut, LayoutDashboard, Search } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useCartStore } from '../store/cartStore';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Navbar() {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const itemCount = useCartStore((s) => s.itemCount);
  const toggleDrawer = useCartStore((s) => s.toggleDrawer);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-charcoal/95 backdrop-blur-md border-b border-medium-gray/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="font-serif text-2xl font-bold text-cream tracking-wider">
            LUXE
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link to="/products" className="text-cream/70 hover:text-gold transition-colors text-sm tracking-wide uppercase">
              Shop
            </Link>
            {user?.role === 'admin' && (
              <Link to="/admin" className="text-cream/70 hover:text-gold transition-colors text-sm tracking-wide uppercase">
                Admin
              </Link>
            )}
          </nav>

          <div className="flex items-center gap-4">
            {searchOpen ? (
              <form onSubmit={handleSearch} className="flex items-center">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="bg-dark-gray border border-light-gray rounded-full px-4 py-1.5 text-sm text-cream placeholder-cream/30 focus:outline-none focus:border-gold w-48"
                  autoFocus
                  onBlur={() => !searchQuery && setSearchOpen(false)}
                />
              </form>
            ) : (
              <button onClick={() => setSearchOpen(true)} className="text-cream/70 hover:text-gold transition-colors">
                <Search size={20} />
              </button>
            )}

            <button onClick={toggleDrawer} className="relative text-cream/70 hover:text-gold transition-colors">
              <ShoppingBag size={20} />
              {itemCount() > 0 && (
                <span className="absolute -top-2 -right-2 bg-gold text-charcoal text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {itemCount()}
                </span>
              )}
            </button>

            {user ? (
              <div className="flex items-center gap-3">
                <Link to="/account/orders" className="text-cream/70 hover:text-gold transition-colors">
                  <User size={20} />
                </Link>
                {user.role === 'admin' && (
                  <Link to="/admin" className="text-cream/70 hover:text-gold transition-colors hidden md:block">
                    <LayoutDashboard size={20} />
                  </Link>
                )}
                <button onClick={logout} className="text-cream/70 hover:text-red-400 transition-colors">
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <Link to="/login" className="text-sm bg-gold text-charcoal px-4 py-1.5 rounded-full font-medium hover:bg-gold-light transition-colors">
                Sign In
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
