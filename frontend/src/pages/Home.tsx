import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import api from '../api/axios';
import ProductCard from '../components/ProductCard';
import { ProductGridSkeleton } from '../components/Skeleton';

interface Product {
  id: number; name: string; slug: string; price: number; image_url: string;
  category_name: string; avg_rating: number; review_count: number;
}
interface Category { id: number; name: string; slug: string; product_count: string; }

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get('/products?limit=8&sort=created_at&order=DESC'),
      api.get('/categories'),
    ]).then(([prodRes, catRes]) => {
      setProducts(prodRes.data.products);
      setCategories(catRes.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-charcoal/95 to-charcoal" />
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }} />
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto animate-fade-in">
          <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/20 rounded-full px-4 py-1.5 mb-8">
            <Sparkles size={14} className="text-gold" />
            <span className="text-gold text-sm tracking-wide">New Collection Available</span>
          </div>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-cream leading-[0.95] mb-6">
            Curated for the <br />
            <span className="text-gold italic">Discerning</span> Eye
          </h1>
          <p className="text-cream/50 text-lg md:text-xl max-w-2xl mx-auto mb-10">
            Discover a refined selection of premium products, handpicked for quality,
            design, and lasting value.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/products"
              className="bg-gold text-charcoal px-8 py-3.5 rounded-full font-medium hover:bg-gold-light transition-colors inline-flex items-center gap-2 text-sm tracking-wide"
            >
              Explore Collection <ArrowRight size={16} />
            </Link>
            <Link
              to="/products"
              className="border border-cream/20 text-cream px-8 py-3.5 rounded-full font-medium hover:border-gold hover:text-gold transition-colors text-sm tracking-wide"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="font-serif text-3xl md:text-4xl text-cream mb-10">Shop by Category</h2>
        <div className="flex flex-wrap gap-3">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/products?category=${cat.slug}`}
              className="bg-medium-gray hover:bg-gold hover:text-charcoal text-cream/70 px-6 py-3 rounded-full text-sm transition-all duration-300 border border-light-gray hover:border-gold"
            >
              {cat.name}
              <span className="ml-2 text-cream/30">({cat.product_count})</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-6 py-10 pb-20">
        <div className="flex items-center justify-between mb-10">
          <h2 className="font-serif text-3xl md:text-4xl text-cream">Featured Products</h2>
          <Link to="/products" className="text-gold text-sm hover:text-gold-light inline-flex items-center gap-1">
            View All <ArrowRight size={14} />
          </Link>
        </div>
        {loading ? (
          <ProductGridSkeleton />
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        )}
      </section>

      {/* Promo Banner */}
      <section className="bg-dark-gray border-y border-medium-gray">
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-28 text-center">
          <h2 className="font-serif text-4xl md:text-5xl text-cream mb-4">
            Timeless Quality, <span className="text-gold italic">Modern Design</span>
          </h2>
          <p className="text-cream/40 max-w-lg mx-auto mb-8">
            Every product in our collection is chosen for its exceptional craftsmanship and enduring appeal.
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 bg-gold text-charcoal px-8 py-3.5 rounded-full font-medium hover:bg-gold-light transition-colors"
          >
            Shop Now <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}
