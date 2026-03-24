import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import CartDrawer from './CartDrawer';
import MobileNav from './MobileNav';

export default function Layout() {
  return (
    <div className="min-h-screen bg-charcoal">
      <Navbar />
      <main className="pb-20 md:pb-0">
        <Outlet />
      </main>
      <CartDrawer />
      <MobileNav />
      <footer className="border-t border-medium-gray py-12 px-6 text-center text-sm text-cream/40">
        <p className="font-serif text-xl text-cream/60 mb-2">LUXE</p>
        <p>&copy; {new Date().getFullYear()} LUXE Store. All rights reserved.</p>
      </footer>
    </div>
  );
}
