import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Plus, Pencil, Trash2, X } from 'lucide-react';
import api from '../../api/axios';
import toast from 'react-hot-toast';
import { TableSkeleton } from '../../components/Skeleton';

interface Product {
  id: number; name: string; slug: string; price: number; stock_quantity: number;
  category_id: number; image_url: string; description: string; category_name: string;
}
interface Category { id: number; name: string; slug: string; }

const emptyForm = { name: '', description: '', price: '', stock_quantity: '', category_id: '', image_url: '' };

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);

  const fetchProducts = () => {
    api.get('/products?limit=100').then((res) => {
      setProducts(res.data.products);
      setLoading(false);
    });
  };

  useEffect(() => {
    fetchProducts();
    api.get('/categories').then((res) => setCategories(res.data));
  }, []);

  const openAdd = () => {
    setEditing(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEdit = (p: Product) => {
    setEditing(p);
    setForm({
      name: p.name,
      description: p.description || '',
      price: p.price.toString(),
      stock_quantity: p.stock_quantity.toString(),
      category_id: p.category_id?.toString() || '',
      image_url: p.image_url || '',
    });
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const payload = {
        ...form,
        price: parseFloat(form.price),
        stock_quantity: parseInt(form.stock_quantity),
        category_id: form.category_id ? parseInt(form.category_id) : null,
      };

      if (editing) {
        await api.put(`/products/${editing.id}`, payload);
        toast.success('Product updated');
      } else {
        await api.post('/products', payload);
        toast.success('Product created');
      }
      setShowModal(false);
      fetchProducts();
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Failed to save product');
    }
    setSubmitting(false);
  };

  const deleteProduct = async (id: number) => {
    if (!confirm('Delete this product?')) return;
    try {
      await api.delete(`/products/${id}`);
      setProducts((prev) => prev.filter((p) => p.id !== id));
      toast.success('Product deleted');
    } catch {
      toast.error('Failed to delete product');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 animate-fade-in">
      <Link to="/admin" className="inline-flex items-center gap-2 text-cream/50 hover:text-gold mb-6 text-sm">
        <ArrowLeft size={16} /> Dashboard
      </Link>

      <div className="flex items-center justify-between mb-8">
        <h1 className="font-serif text-3xl text-cream">Products</h1>
        <button onClick={openAdd} className="bg-gold text-charcoal px-5 py-2 rounded-full text-sm font-medium hover:bg-gold-light transition-colors flex items-center gap-2">
          <Plus size={16} /> Add Product
        </button>
      </div>

      {loading ? (
        <TableSkeleton rows={8} />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-medium-gray text-cream/40">
                <th className="text-left py-3 px-4 font-medium">Product</th>
                <th className="text-left py-3 px-4 font-medium">Category</th>
                <th className="text-left py-3 px-4 font-medium">Price</th>
                <th className="text-left py-3 px-4 font-medium">Stock</th>
                <th className="text-right py-3 px-4 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-medium-gray/50">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-dark-gray/50">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <img src={p.image_url} alt="" className="w-10 h-10 object-cover rounded" />
                      <span className="text-cream">{p.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-cream/60">{p.category_name}</td>
                  <td className="py-3 px-4 text-gold">${Number(p.price).toFixed(2)}</td>
                  <td className="py-3 px-4">
                    <span className={p.stock_quantity < 10 ? 'text-red-400' : 'text-cream/60'}>
                      {p.stock_quantity}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button onClick={() => openEdit(p)} className="text-cream/40 hover:text-gold mr-3"><Pencil size={14} /></button>
                    <button onClick={() => deleteProduct(p.id)} className="text-cream/40 hover:text-red-400"><Trash2 size={14} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
          <div className="bg-dark-gray rounded-lg p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto animate-scale-in" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-serif text-xl text-cream">{editing ? 'Edit Product' : 'Add Product'}</h2>
              <button onClick={() => setShowModal(false)} className="text-cream/40 hover:text-cream"><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text" placeholder="Product Name" required value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full bg-medium-gray border border-light-gray rounded-lg px-4 py-2.5 text-cream text-sm placeholder-cream/30 focus:outline-none focus:border-gold"
              />
              <textarea
                placeholder="Description" rows={3} value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full bg-medium-gray border border-light-gray rounded-lg px-4 py-2.5 text-cream text-sm placeholder-cream/30 focus:outline-none focus:border-gold resize-none"
              />
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="number" step="0.01" placeholder="Price" required value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  className="w-full bg-medium-gray border border-light-gray rounded-lg px-4 py-2.5 text-cream text-sm placeholder-cream/30 focus:outline-none focus:border-gold"
                />
                <input
                  type="number" placeholder="Stock Quantity" required value={form.stock_quantity}
                  onChange={(e) => setForm({ ...form, stock_quantity: e.target.value })}
                  className="w-full bg-medium-gray border border-light-gray rounded-lg px-4 py-2.5 text-cream text-sm placeholder-cream/30 focus:outline-none focus:border-gold"
                />
              </div>
              <select
                value={form.category_id}
                onChange={(e) => setForm({ ...form, category_id: e.target.value })}
                className="w-full bg-medium-gray border border-light-gray rounded-lg px-4 py-2.5 text-cream text-sm focus:outline-none focus:border-gold"
              >
                <option value="">Select Category</option>
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>{c.name}</option>
                ))}
              </select>
              <input
                type="url" placeholder="Image URL" value={form.image_url}
                onChange={(e) => setForm({ ...form, image_url: e.target.value })}
                className="w-full bg-medium-gray border border-light-gray rounded-lg px-4 py-2.5 text-cream text-sm placeholder-cream/30 focus:outline-none focus:border-gold"
              />
              <button
                type="submit" disabled={submitting}
                className="w-full bg-gold text-charcoal py-3 rounded-full font-medium hover:bg-gold-light transition-colors disabled:opacity-50"
              >
                {submitting ? 'Saving...' : editing ? 'Update Product' : 'Create Product'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
