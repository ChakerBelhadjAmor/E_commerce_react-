import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingBag, Star, Minus, Plus, ArrowLeft } from 'lucide-react';
import api from '../api/axios';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';
import { useNavigate } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import toast from 'react-hot-toast';

interface Product {
  id: number; name: string; slug: string; description: string; price: number;
  stock_quantity: number; image_url: string; category_name: string; category_slug: string;
  avg_rating: number; review_count: number;
}
interface Review {
  id: number; user_name: string; rating: number; comment: string; created_at: string;
}

export default function ProductDetail() {
  const { slug } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [related, setRelated] = useState<Product[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
  const [submitting, setSubmitting] = useState(false);
  const addItem = useCartStore((s) => s.addItem);
  const user = useAuthStore((s) => s.user);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    setQuantity(1);
    api.get(`/products/${slug}`).then((res) => {
      const p = res.data;
      setProduct(p);
      setLoading(false);

      api.get(`/products/${p.id}/reviews`).then((r) => setReviews(r.data));
      api.get(`/products?category=${p.category_slug}&limit=4`).then((r) => {
        setRelated(r.data.products.filter((rp: Product) => rp.id !== p.id).slice(0, 4));
      });
    }).catch(() => {
      setLoading(false);
    });
  }, [slug]);

  const handleAddToCart = () => {
    if (!user) { navigate('/login'); return; }
    addItem(product!.id, quantity);
  };

  const submitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) { navigate('/login'); return; }
    setSubmitting(true);
    try {
      await api.post(`/products/${product!.id}/reviews`, reviewForm);
      const r = await api.get(`/products/${product!.id}/reviews`);
      setReviews(r.data);
      setReviewForm({ rating: 5, comment: '' });
      toast.success('Review submitted');
    } catch (err: any) {
      toast.error(err.response?.data?.error || 'Failed to submit review');
    }
    setSubmitting(false);
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid md:grid-cols-2 gap-12">
          <div className="skeleton aspect-square rounded-lg" />
          <div className="space-y-4">
            <div className="skeleton h-8 w-3/4 rounded" />
            <div className="skeleton h-6 w-1/4 rounded" />
            <div className="skeleton h-24 w-full rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20 text-center">
        <p className="text-cream/40 text-lg">Product not found</p>
        <Link to="/products" className="text-gold mt-4 inline-block">Back to Shop</Link>
      </div>
    );
  }

  const rating = Number(product.avg_rating) || 0;

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <Link to="/products" className="inline-flex items-center gap-2 text-cream/50 hover:text-gold mb-8 text-sm transition-colors">
        <ArrowLeft size={16} /> Back to Shop
      </Link>

      <div className="grid md:grid-cols-2 gap-12 animate-fade-in">
        <div className="overflow-hidden rounded-lg bg-dark-gray">
          <img src={product.image_url} alt={product.name} className="w-full aspect-square object-cover" />
        </div>

        <div>
          <span className="text-cream/40 text-sm tracking-wide uppercase">{product.category_name}</span>
          <h1 className="font-serif text-3xl md:text-4xl text-cream mt-2 mb-4">{product.name}</h1>

          {rating > 0 && (
            <div className="flex items-center gap-2 mb-4">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} size={16} className={s <= Math.round(rating) ? 'fill-gold text-gold' : 'text-light-gray'} />
                ))}
              </div>
              <span className="text-cream/50 text-sm">
                {rating.toFixed(1)} ({product.review_count} {product.review_count === 1 ? 'review' : 'reviews'})
              </span>
            </div>
          )}

          <p className="font-serif text-3xl text-gold mb-6">${product.price.toFixed(2)}</p>
          <p className="text-cream/60 leading-relaxed mb-8">{product.description}</p>

          <p className="text-sm text-cream/40 mb-6">
            {product.stock_quantity > 0 ? (
              <span className="text-green-400">In Stock ({product.stock_quantity} available)</span>
            ) : (
              <span className="text-red-400">Out of Stock</span>
            )}
          </p>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center bg-medium-gray rounded-full">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-3 text-cream/60 hover:text-cream"><Minus size={16} /></button>
              <span className="w-10 text-center text-cream">{quantity}</span>
              <button onClick={() => setQuantity(Math.min(product.stock_quantity, quantity + 1))} className="p-3 text-cream/60 hover:text-cream"><Plus size={16} /></button>
            </div>
            <button
              onClick={handleAddToCart}
              disabled={product.stock_quantity === 0}
              className="flex-1 bg-gold text-charcoal py-3.5 rounded-full font-medium hover:bg-gold-light transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <ShoppingBag size={18} />
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <section className="mt-16 border-t border-medium-gray pt-12">
        <h2 className="font-serif text-2xl text-cream mb-8">Customer Reviews</h2>

        {user && (
          <form onSubmit={submitReview} className="bg-dark-gray rounded-lg p-6 mb-8">
            <h3 className="text-cream text-sm font-medium mb-4">Write a Review</h3>
            <div className="flex items-center gap-1 mb-4">
              {[1, 2, 3, 4, 5].map((s) => (
                <button key={s} type="button" onClick={() => setReviewForm({ ...reviewForm, rating: s })}>
                  <Star size={20} className={s <= reviewForm.rating ? 'fill-gold text-gold' : 'text-light-gray'} />
                </button>
              ))}
            </div>
            <textarea
              value={reviewForm.comment}
              onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
              placeholder="Share your thoughts..."
              rows={3}
              className="w-full bg-medium-gray border border-light-gray rounded-lg px-4 py-3 text-cream text-sm placeholder-cream/30 focus:outline-none focus:border-gold resize-none mb-4"
            />
            <button
              type="submit"
              disabled={submitting}
              className="bg-gold text-charcoal px-6 py-2 rounded-full text-sm font-medium hover:bg-gold-light transition-colors disabled:opacity-50"
            >
              {submitting ? 'Submitting...' : 'Submit Review'}
            </button>
          </form>
        )}

        {reviews.length === 0 ? (
          <p className="text-cream/30 text-sm">No reviews yet. Be the first to review this product!</p>
        ) : (
          <div className="space-y-4">
            {reviews.map((review) => (
              <div key={review.id} className="bg-dark-gray rounded-lg p-5 animate-fade-in">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-cream font-medium text-sm">{review.user_name}</span>
                  <span className="text-cream/30 text-xs">{new Date(review.created_at).toLocaleDateString()}</span>
                </div>
                <div className="flex mb-2">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={14} className={s <= review.rating ? 'fill-gold text-gold' : 'text-light-gray'} />
                  ))}
                </div>
                {review.comment && <p className="text-cream/60 text-sm">{review.comment}</p>}
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="mt-16 border-t border-medium-gray pt-12">
          <h2 className="font-serif text-2xl text-cream mb-8">You May Also Like</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {related.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
