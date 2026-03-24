import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { DollarSign, Package, ShoppingCart, Users, AlertTriangle } from 'lucide-react';
import api from '../../api/axios';

interface DashboardData {
  total_revenue: number;
  order_counts: { status: string; count: string }[];
  total_products: number;
  total_users: number;
  low_stock_products: { id: number; name: string; stock_quantity: number }[];
}

export default function AdminDashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/admin/dashboard').then((res) => {
      setData(res.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const totalOrders = data?.order_counts.reduce((sum, c) => sum + parseInt(c.count), 0) || 0;

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => <div key={i} className="skeleton h-28 rounded-lg" />)}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 animate-fade-in">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-serif text-3xl text-cream">Admin Dashboard</h1>
        <nav className="flex gap-4 text-sm">
          <Link to="/admin/orders" className="text-cream/50 hover:text-gold transition-colors">Orders</Link>
          <Link to="/admin/products" className="text-cream/50 hover:text-gold transition-colors">Products</Link>
          <Link to="/admin/categories" className="text-cream/50 hover:text-gold transition-colors">Categories</Link>
        </nav>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-dark-gray rounded-lg p-5 border border-medium-gray">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-green-500/10 rounded-lg flex items-center justify-center">
              <DollarSign size={20} className="text-green-400" />
            </div>
            <span className="text-cream/40 text-sm">Revenue</span>
          </div>
          <p className="font-serif text-2xl text-cream">${data?.total_revenue.toFixed(2)}</p>
        </div>
        <div className="bg-dark-gray rounded-lg p-5 border border-medium-gray">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-blue-500/10 rounded-lg flex items-center justify-center">
              <ShoppingCart size={20} className="text-blue-400" />
            </div>
            <span className="text-cream/40 text-sm">Orders</span>
          </div>
          <p className="font-serif text-2xl text-cream">{totalOrders}</p>
        </div>
        <div className="bg-dark-gray rounded-lg p-5 border border-medium-gray">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-purple-500/10 rounded-lg flex items-center justify-center">
              <Package size={20} className="text-purple-400" />
            </div>
            <span className="text-cream/40 text-sm">Products</span>
          </div>
          <p className="font-serif text-2xl text-cream">{data?.total_products}</p>
        </div>
        <div className="bg-dark-gray rounded-lg p-5 border border-medium-gray">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-gold/10 rounded-lg flex items-center justify-center">
              <Users size={20} className="text-gold" />
            </div>
            <span className="text-cream/40 text-sm">Users</span>
          </div>
          <p className="font-serif text-2xl text-cream">{data?.total_users}</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Order breakdown */}
        <div className="bg-dark-gray rounded-lg p-6 border border-medium-gray">
          <h2 className="text-cream font-medium mb-4">Order Status Breakdown</h2>
          <div className="space-y-3">
            {data?.order_counts.map((oc) => (
              <div key={oc.status} className="flex items-center justify-between">
                <span className="text-cream/60 text-sm capitalize">{oc.status}</span>
                <span className="text-cream font-medium">{oc.count}</span>
              </div>
            ))}
            {(!data?.order_counts || data.order_counts.length === 0) && (
              <p className="text-cream/30 text-sm">No orders yet</p>
            )}
          </div>
        </div>

        {/* Low stock */}
        <div className="bg-dark-gray rounded-lg p-6 border border-medium-gray">
          <h2 className="text-cream font-medium mb-4 flex items-center gap-2">
            <AlertTriangle size={16} className="text-yellow-400" />
            Low Stock Alerts
          </h2>
          <div className="space-y-3">
            {data?.low_stock_products.map((p) => (
              <div key={p.id} className="flex items-center justify-between">
                <span className="text-cream/60 text-sm">{p.name}</span>
                <span className={`text-sm font-medium ${p.stock_quantity <= 5 ? 'text-red-400' : 'text-yellow-400'}`}>
                  {p.stock_quantity} left
                </span>
              </div>
            ))}
            {(!data?.low_stock_products || data.low_stock_products.length === 0) && (
              <p className="text-cream/30 text-sm">All products well stocked</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
