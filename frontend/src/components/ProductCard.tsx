import { Link } from 'react-router-dom';
import { ShoppingBag, Star } from 'lucide-react';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';
import { useNavigate } from 'react-router-dom';

interface Props {
  product: {
    id: number;
    name: string;
    slug: string;
    price: number;
    image_url: string;
    category_name?: string;
    avg_rating?: number;
    review_count?: number;
  };
  index?: number;
}

export default function ProductCard({ product, index = 0 }: Props) {
  const addItem = useCartStore((s) => s.addItem);
  const user = useAuthStore((s) => s.user);
  const navigate = useNavigate();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }
    addItem(product.id);
  };

  const rating = Number(product.avg_rating) || 0;

  return (
    <Link
      to={`/products/${product.slug}`}
      className="group block animate-fade-in-up"
      style={{ animationDelay: `${index * 80}ms`, animationFillMode: 'both' }}
    >
      <div className="relative overflow-hidden rounded-lg bg-dark-gray">
        <img
          src={product.image_url}
          alt={product.name}
          className="w-full aspect-[3/4] object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.category_name && (
          <span className="absolute top-3 left-3 bg-charcoal/80 backdrop-blur-sm text-cream/80 text-xs px-3 py-1 rounded-full">
            {product.category_name}
          </span>
        )}
        <button
          onClick={handleAddToCart}
          className="absolute bottom-0 left-0 right-0 bg-gold text-charcoal py-3 font-medium text-sm flex items-center justify-center gap-2 translate-y-full group-hover:translate-y-0 transition-transform duration-300"
        >
          <ShoppingBag size={16} />
          Add to Cart
        </button>
      </div>
      <div className="mt-3 px-1">
        <h3 className="text-cream text-sm font-medium truncate">{product.name}</h3>
        <div className="flex items-center justify-between mt-1">
          <span className="text-gold font-serif text-lg">${product.price.toFixed(2)}</span>
          {rating > 0 && (
            <div className="flex items-center gap-1 text-xs text-cream/50">
              <Star size={12} className="fill-gold text-gold" />
              <span>{rating.toFixed(1)}</span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
