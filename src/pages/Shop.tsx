import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { CATEGORIES } from '../constants';
import ProductCard from '../components/ProductCard';
import { ChevronRight, Filter, SlidersHorizontal } from 'lucide-react';
import { useState, useEffect } from 'react';
import { db, collection, getDocs, query, where } from '../lib/firebase';
import { Product } from '../types';

export default function Shop() {
  const { slug } = useParams<{ slug: string }>();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const category = CATEGORIES.find(c => c.slug === slug);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        let q;
        if (slug === 'all') {
          q = collection(db, 'products');
        } else {
          q = query(collection(db, 'products'), where('category', '==', slug));
        }
        const snapshot = await getDocs(q);
        const prods = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
        setProducts(prods);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [slug]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="container mx-auto px-4 py-12"
    >
      {/* Breadcrumbs */}
      <div className="flex items-center space-x-2 text-xs font-bold text-slate-400 uppercase tracking-widest mb-8">
        <Link to="/" className="hover:text-indigo-600">Home</Link>
        <ChevronRight size={12} />
        <Link to="/category/all" className="hover:text-indigo-600">Shop</Link>
        {category && (
          <>
            <ChevronRight size={12} />
            <span className="text-indigo-600">{category.name}</span>
          </>
        )}
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 space-y-6 md:space-y-0 text-center md:text-left">
        <div className="w-full md:w-auto">
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight leading-none italic mb-4">
            {category ? category.name : 'All Products'}
          </h1>
          <p className="text-slate-500 font-light text-lg">
            {category?.description || 'Explore our full range of futuristic tech and professional gadgets.'}
          </p>
        </div>
        <div className="flex space-x-4 w-full md:w-auto">
           <button className="flex-1 md:flex-none h-12 px-6 flex items-center justify-center space-x-2 border border-slate-200 rounded-xl bg-white hover:border-indigo-600 transition-colors">
             <Filter size={18} />
             <span className="font-bold text-sm">Sort</span>
           </button>
           <button className="flex-1 md:flex-none h-12 px-6 flex items-center justify-center space-x-2 border border-slate-200 rounded-xl bg-white hover:border-indigo-600 transition-colors">
             <SlidersHorizontal size={18} />
             <span className="font-bold text-sm">Filter</span>
           </button>
        </div>
      </div>

      {products.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="bg-slate-50 rounded-[40px] border-2 border-dashed border-slate-200 p-20 text-center">
          <p className="text-xl text-slate-400 font-bold mb-4 italic">No products found in this category yet.</p>
          <Link 
            to="/category/all" 
            className="inline-flex h-12 px-8 bg-indigo-600 text-white rounded-xl items-center justify-center font-bold"
          >
            Explore All Products
          </Link>
        </div>
      )}
    </motion.div>
  );
}
