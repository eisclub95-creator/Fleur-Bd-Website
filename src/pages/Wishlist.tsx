import { useState, useEffect } from 'react';
import { useWishlistStore } from '../store/wishlistStore';
import { Product } from '../types';
import ProductCard from '../components/ProductCard';
import { Heart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { productService } from '../services/dataService';

export default function Wishlist() {
  const { ids } = useWishlistStore();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    productService.getProducts()
      .then(data => {
        setProducts(data?.filter((p: Product) => ids.includes(p._id)) || []);
        setLoading(false);
      });
  }, [ids]);

  if (ids.length === 0) {
    return (
      <div className="min-h-screen bg-pink-50 flex flex-col items-center justify-center p-4">
        <div className="bg-white border-2 border-pink-200 p-12 shadow-[12px_12px_0px_0px_rgba(244,114,182,0.1)] text-center max-w-lg">
          <div className="bg-pink-100 w-20 h-20 flex items-center justify-center mx-auto mb-8 border-2 border-pink-200">
            <Heart size={40} className="text-pink-500" />
          </div>
          <h1 className="text-5xl font-display font-black uppercase mb-4 tracking-tighter">Wishlist Empty</h1>
          <p className="text-pink-400 font-boxy font-bold uppercase text-xs tracking-widest mb-8">Save pieces you love for later inspiration.</p>
          <Link to="/shop" className="btn-fleur inline-block">Browse Pieces</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-pink-50 min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-6xl md:text-9xl font-display font-black uppercase tracking-tighter mb-16 text-center text-pink-600">My Wishlist</h1>
        
        {loading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="aspect-[3/4] bg-pink-100 animate-pulse border-2 border-pink-200" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map(product => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
