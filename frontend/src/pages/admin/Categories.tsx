import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Plus } from 'lucide-react';
import api from '../../api/axios';
import toast from 'react-hot-toast';

interface Category { id: number; name: string; slug: string; product_count: string; }

export default function AdminCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [newName, setNewName] = useState('');
  const [adding, setAdding] = useState(false);

  const fetchCategories = () => {
    api.get('/categories').then((res) => {
      setCategories(res.data);
      setLoading(false);
    });
  };

  useEffect(() => { fetchCategories(); }, []);

  const addCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    setAdding(true);
    try {
      await api.post('/categories', { name: newName.trim() });
      setNewName('');
      fetchCategories();
      toast.success('Category created');
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Failed to create category');
    }
    setAdding(false);
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-10 animate-fade-in">
      <Link to="/admin" className="inline-flex items-center gap-2 text-cream/50 hover:text-gold mb-6 text-sm">
        <ArrowLeft size={16} /> Dashboard
      </Link>

      <h1 className="font-serif text-3xl text-cream mb-8">Categories</h1>

      <form onSubmit={addCategory} className="flex gap-3 mb-8">
        <input
          type="text"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="New category name..."
          className="flex-1 bg-dark-gray border border-light-gray rounded-full px-5 py-2.5 text-cream text-sm placeholder-cream/30 focus:outline-none focus:border-gold"
        />
        <button
          type="submit"
          disabled={adding}
          className="bg-gold text-charcoal px-5 py-2.5 rounded-full text-sm font-medium hover:bg-gold-light transition-colors disabled:opacity-50 flex items-center gap-2"
        >
          <Plus size={16} /> Add
        </button>
      </form>

      {loading ? (
        <div className="space-y-3">{[1, 2, 3].map((i) => <div key={i} className="skeleton h-14 rounded-lg" />)}</div>
      ) : (
        <div className="space-y-3">
          {categories.map((cat) => (
            <div key={cat.id} className="bg-dark-gray rounded-lg p-4 flex items-center justify-between">
              <div>
                <p className="text-cream font-medium">{cat.name}</p>
                <p className="text-cream/40 text-xs">/{cat.slug}</p>
              </div>
              <span className="text-cream/40 text-sm">{cat.product_count} products</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
