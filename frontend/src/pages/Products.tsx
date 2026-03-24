import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, ChevronLeft, ChevronRight } from 'lucide-react';
import api from '../api/axios';
import ProductCard from '../components/ProductCard';
import { ProductGridSkeleton } from '../components/Skeleton';

interface Product {
  id: number; name: string; slug: string; price: number; image_url: string;
  category_name: string; avg_rating: number; review_count: number;
}
interface Category { id: number; name: string; slug: string; }
interface Pagination { page: number; limit: number; total: number; pages: number; }

export default function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [pagination, setPagination] = useState<Pagination>({ page: 1, limit: 12, total: 0, pages: 0 });
  const [loading, setLoading] = useState(true);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const category = searchParams.get('category') || '';
  const search = searchParams.get('search') || '';
  const sort = searchParams.get('sort') || 'created_at';
  const order = searchParams.get('order') || 'DESC';
  const minPrice = searchParams.get('min_price') || '';
  const maxPrice = searchParams.get('max_price') || '';
  const page = parseInt(searchParams.get('page') || '1');

  useEffect(() => {
    api.get('/categories').then((res) => setCategories(res.data));
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    params.set('page', page.toString());
    params.set('limit', '12');
    params.set('sort', sort);
    params.set('order', order);
    if (search) params.set('search', search);
    if (category) params.set('category', category);
    if (minPrice) params.set('min_price', minPrice);
    if (maxPrice) params.set('max_price', maxPrice);

    api.get(`/products?${params.toString()}`).then((res) => {
      setProducts(res.data.products);
      setPagination(res.data.pagination);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, [category, search, sort, order, minPrice, maxPrice, page]);

  const updateFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams);
    if (value) params.set(key, value);
    else params.delete(key);
    params.delete('page');
    setSearchParams(params);
  };

  const goToPage = (p: number) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', p.toString());
    setSearchParams(params);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="mb-8">
        <h1 className="font-serif text-4xl text-cream mb-2">Shop</h1>
        <p className="text-cream/40">{pagination.total} products</p>
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-4 mb-8">
        <button
          onClick={() => setFiltersOpen(!filtersOpen)}
          className="md:hidden flex items-center gap-2 text-cream/60 border border-light-gray px-4 py-2 rounded-full text-sm"
        >
          <SlidersHorizontal size={16} /> Filters
        </button>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => updateFilter('category', '')}
            className={`px-4 py-1.5 rounded-full text-sm transition-all ${
              !category ? 'bg-gold text-charcoal' : 'bg-medium-gray text-cream/60 hover:text-cream'
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => updateFilter('category', cat.slug)}
              className={`px-4 py-1.5 rounded-full text-sm transition-all ${
                category === cat.slug ? 'bg-gold text-charcoal' : 'bg-medium-gray text-cream/60 hover:text-cream'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="ml-auto flex items-center gap-3">
          <select
            value={`${sort}-${order}`}
            onChange={(e) => {
              const [s, o] = e.target.value.split('-');
              updateFilter('sort', s);
              const params = new URLSearchParams(searchParams);
              params.set('sort', s);
              params.set('order', o);
              params.delete('page');
              setSearchParams(params);
            }}
            className="bg-medium-gray border border-light-gray text-cream text-sm rounded-full px-4 py-2 focus:outline-none focus:border-gold"
          >
            <option value="created_at-DESC">Newest</option>
            <option value="created_at-ASC">Oldest</option>
            <option value="price-ASC">Price: Low to High</option>
            <option value="price-DESC">Price: High to Low</option>
            <option value="name-ASC">Name: A-Z</option>
          </select>
        </div>
      </div>

      <div className="flex gap-8">
        {/* Sidebar Filters */}
        <aside className={`${filtersOpen ? 'block' : 'hidden'} md:block w-full md:w-56 shrink-0`}>
          <div className="bg-dark-gray rounded-lg p-5 space-y-6 sticky top-24">
            <div>
              <h3 className="text-cream text-sm font-medium mb-3">Price Range</h3>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  placeholder="Min"
                  value={minPrice}
                  onChange={(e) => updateFilter('min_price', e.target.value)}
                  className="w-full bg-medium-gray border border-light-gray rounded-lg px-3 py-2 text-sm text-cream placeholder-cream/30 focus:outline-none focus:border-gold"
                />
                <span className="text-cream/30">—</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={maxPrice}
                  onChange={(e) => updateFilter('max_price', e.target.value)}
                  className="w-full bg-medium-gray border border-light-gray rounded-lg px-3 py-2 text-sm text-cream placeholder-cream/30 focus:outline-none focus:border-gold"
                />
              </div>
            </div>
            {(category || minPrice || maxPrice || search) && (
              <button
                onClick={() => setSearchParams({})}
                className="w-full text-sm text-cream/50 hover:text-gold border border-light-gray rounded-full py-2 transition-colors"
              >
                Clear All Filters
              </button>
            )}
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          {loading ? (
            <ProductGridSkeleton />
          ) : products.length === 0 ? (
            <div className="text-center py-20 text-cream/40">
              <p className="text-lg mb-2">No products found</p>
              <p className="text-sm">Try adjusting your filters</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </div>

              {/* Pagination */}
              {pagination.pages > 1 && (
                <div className="flex items-center justify-center gap-2 mt-12">
                  <button
                    onClick={() => goToPage(page - 1)}
                    disabled={page <= 1}
                    className="p-2 rounded-full bg-medium-gray text-cream/60 hover:text-cream disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((p) => (
                    <button
                      key={p}
                      onClick={() => goToPage(p)}
                      className={`w-10 h-10 rounded-full text-sm font-medium transition-all ${
                        p === page ? 'bg-gold text-charcoal' : 'bg-medium-gray text-cream/60 hover:text-cream'
                      }`}
                    >
                      {p}
                    </button>
                  ))}
                  <button
                    onClick={() => goToPage(page + 1)}
                    disabled={page >= pagination.pages}
                    className="p-2 rounded-full bg-medium-gray text-cream/60 hover:text-cream disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
