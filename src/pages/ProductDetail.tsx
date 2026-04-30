import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { formatPrice } from '../lib/utils';
import { ShoppingCart, MessageCircle, Truck, ShieldCheck, ArrowLeft, Star, CheckCircle2 } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { useState, useEffect } from 'react';
import { db, doc, getDoc, query, collection, where, limit, getDocs } from '../lib/firebase';
import { Product } from '../types';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProductData = async () => {
      if (!id) return;
      setLoading(true);
      try {
        const docRef = doc(db, 'products', id);
        const snapshot = await getDoc(docRef);
        if (snapshot.exists()) {
          const prod = { id: snapshot.id, ...snapshot.data() } as Product;
          setProduct(prod);

          // Fetch related products
          const q = query(collection(db, 'products'), where('category', '==', prod.category), limit(5));
          const relatedSnapshot = await getDocs(q);
          const related = relatedSnapshot.docs
            .map(doc => ({ id: doc.id, ...doc.data() } as Product))
            .filter(p => p.id !== prod.id);
          setRelatedProducts(related);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProductData();
  }, [id]);

  if (loading) {
    return <div className="container mx-auto px-4 py-20 text-center font-black animate-pulse text-indigo-600 italic">FETCHING FUTURE GADGET...</div>;
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl font-black text-slate-900 mb-6 italic uppercase">Product Not Found</h2>
        <Link to="/category/all" className="inline-flex h-12 px-8 bg-indigo-600 text-white rounded-xl items-center justify-center font-bold">
          Back to Shop
        </Link>
      </div>
    );
  }

  const waUrl = `https://wa.me/254700000000?text=${encodeURIComponent(`Hello Trendy Gadgets, I'm interested in the ${product.name}.`)}`;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pb-20"
    >
      <div className="container mx-auto px-4 pt-10">
        <Link 
          to={`/category/${product.category}`} 
          className="inline-flex items-center space-x-2 text-xs font-bold text-slate-400 uppercase tracking-widest mb-10 hover:text-indigo-600 transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Back to {product.category.replace('-', ' ')}</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Gallery */}
          <div className="space-y-6">
            <motion.div 
               initial={{ scale: 0.9, opacity: 0 }}
               animate={{ scale: 1, opacity: 1 }}
               className="aspect-square bg-slate-100 rounded-[40px] overflow-hidden border border-slate-100"
            >
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="aspect-square bg-slate-100 rounded-2xl overflow-hidden cursor-pointer hover:ring-2 hover:ring-indigo-600 transition-all">
                   <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover opacity-50 grayscale hover:opacity-100 hover:grayscale-0 transition-all"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="space-y-8">
            <div>
              <div className="flex items-center space-x-4 mb-4">
                <span className="text-[10px] font-black text-indigo-600 uppercase tracking-[0.2em] bg-indigo-50 px-3 py-1 rounded-full">
                  {product.category.replace('-', ' ')}
                </span>
                <div className="flex items-center space-x-1 text-orange-500">
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <span className="text-xs text-slate-400 font-bold ml-2">(24 Reviews)</span>
                </div>
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-none mb-4 italic uppercase">
                {product.name}
              </h1>
              <p className="text-3xl font-black text-slate-900">{formatPrice(product.price)}</p>
            </div>

            <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100 italic font-light text-slate-600">
              <p>{product.description}</p>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-black text-slate-900 uppercase tracking-widest flex items-center">
                <CheckCircle2 size={16} className="text-green-500 mr-2" />
                Key Features
              </h4>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {product.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center space-x-3 text-sm text-slate-600">
                    <div className="w-1.5 h-1.5 bg-indigo-600 rounded-full" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <button className="flex-1 h-14 bg-slate-900 text-white rounded-2xl flex items-center justify-center font-black space-x-3 hover:bg-slate-800 transition-all shadow-xl shadow-slate-200">
                <ShoppingCart size={20} />
                <span>Add to Cart</span>
              </button>
              <a 
                href={waUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 h-14 bg-green-500 text-white rounded-2xl flex items-center justify-center font-black space-x-3 hover:bg-green-600 transition-all shadow-xl shadow-green-100"
              >
                <MessageCircle size={20} />
                <span>Order via WhatsApp</span>
              </a>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-8 border-t border-slate-100">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
                  <Truck size={20} />
                </div>
                <div>
                  <h5 className="text-xs font-bold text-slate-900">Fast Delivery</h5>
                  <p className="text-[10px] text-slate-400">Nairobi Wide</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center text-green-600">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <h5 className="text-xs font-bold text-slate-900">1 Year Warranty</h5>
                  <p className="text-[10px] text-slate-400">Genuine Product</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-32">
            <div className="flex justify-between items-end mb-12">
              <h2 className="text-3xl font-black text-slate-900 italic tracking-tight">You Might Also Like</h2>
              <Link to={`/category/${product.category}`} className="text-indigo-600 font-bold hover:underline text-sm">
                View Category
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.slice(0, 4).map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}
