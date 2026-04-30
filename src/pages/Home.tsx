import { motion } from 'motion/react';
import { ArrowRight, Zap, ShieldCheck, Truck, Star, PhoneCall } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../constants';
import ProductCard from '../components/ProductCard';
import * as LucideIcons from 'lucide-react';
import { useState, useEffect } from 'react';
import { db, collection, getDocs, query, where, limit } from '../lib/firebase';
import { Product } from '../types';

const DynamicIcon = ({ name, className }: { name: string; className?: string }) => {
  const Icon = (LucideIcons as any)[name];
  return Icon ? <Icon className={className} /> : <Zap className={className} />;
};

export default function Home() {
  const [hotDeals, setHotDeals] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHotDeals = async () => {
      try {
        const q = query(collection(db, 'products'), where('isHotDeals', '==', true), limit(4));
        const snapshot = await getDocs(q);
        const deals = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
        setHotDeals(deals);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchHotDeals();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pb-20"
    >
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center pt-10 pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2070&auto=format&fit=crop"
            className="w-full h-full object-cover opacity-5 dark:opacity-10"
            alt="Hero Background"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-slate-50/50 to-white" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center space-x-2 bg-indigo-50 border border-indigo-100 px-4 py-2 rounded-full mb-8"
            >
              <Zap size={16} className="text-indigo-600 animate-pulse" />
              <span className="text-indigo-700 text-xs font-bold uppercase tracking-widest">The Future is Here</span>
            </motion.div>
            
            <motion.h1
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-5xl md:text-7xl font-black text-slate-900 tracking-tight leading-[0.9] mb-8"
            >
              We are the <span className="text-indigo-600 italic">Future</span><br />
              you've been looking for.
            </motion.h1>

            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed font-light"
            >
              Discover high-end electronics, security gadgets, and photography tools directly in the heart of Nairobi CBD. Professional tech for professional creators.
            </motion.p>

            <motion.div
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6"
            >
              <Link
                to="/category/all"
                className="w-full sm:w-auto h-16 px-10 bg-slate-900 text-white rounded-2xl flex items-center justify-center text-lg font-bold shadow-xl shadow-slate-200 hover:bg-slate-800 transition-all group"
              >
                <span>Shop Now</span>
                <ArrowRight size={20} className="ml-2 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href="https://wa.me/254700000000"
                className="w-full sm:w-auto h-16 px-10 bg-white border-2 border-slate-100 text-slate-900 rounded-2xl flex items-center justify-center text-lg font-bold hover:border-indigo-200 hover:bg-indigo-50/50 transition-all"
              >
                <PhoneCall size={20} className="mr-2 text-indigo-600" />
                <span>Enquire Now</span>
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-white border-y border-slate-100 py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600">
                <ShieldCheck size={24} />
              </div>
              <div>
                <h4 className="font-bold text-slate-900">Genuine Products</h4>
                <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold">Quality Guaranteed</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center text-green-600">
                <Truck size={24} />
              </div>
              <div>
                <h4 className="font-bold text-slate-900">Fast Delivery</h4>
                <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold">Across Nairobi CBD</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-orange-50 rounded-2xl flex items-center justify-center text-orange-600">
                <Zap size={24} />
              </div>
              <div>
                <h4 className="font-bold text-slate-900">Expert Advice</h4>
                <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold">Pro Tech Support</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600">
                <Star size={24} />
              </div>
              <div>
                <h4 className="font-bold text-slate-900">Verified Reviews</h4>
                <p className="text-xs text-slate-500 uppercase tracking-widest font-semibold">Trusted by Millions</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-24 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-16">
            <div>
              <p className="text-indigo-600 text-xs font-black uppercase tracking-[0.2em] mb-4">Discover</p>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-none">Browse Categories</h2>
            </div>
            <Link to="/category/all" className="hidden md:flex items-center text-indigo-600 font-bold hover:underline">
              View All <ArrowRight size={18} className="ml-2" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {CATEGORIES.map((cat, idx) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                viewport={{ once: true }}
              >
                <Link
                  to={`/category/${cat.slug}`}
                  className="group block bg-white border border-slate-100 rounded-3xl p-8 h-full shadow-sm hover:shadow-xl hover:shadow-indigo-500/5 transition-all text-center"
                >
                  <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center mx-auto mb-6 text-slate-400 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300 transform group-hover:scale-110 group-hover:rotate-6">
                    <DynamicIcon name={cat.icon} />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 leading-tight group-hover:text-indigo-600 transition-colors">
                    {cat.name}
                  </h3>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Hot Deals */}
      <section className="py-24 bg-slate-900 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full overflow-hidden opacity-10 pointer-events-none">
          <Zap size={600} className="text-white transform translate-x-1/2 -translate-y-1/2" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-16 space-y-6 md:space-y-0 text-center md:text-left">
            <div>
              <div className="inline-flex items-center space-x-2 bg-orange-500/20 border border-orange-500/30 px-3 py-1 rounded-full mb-4">
                <Zap size={14} className="text-orange-500" />
                <span className="text-orange-500 text-[10px] font-black uppercase tracking-widest">Limited Time Offer</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-black text-white tracking-tight leading-none italic">
                Hot <span className="text-orange-500">Deals</span>
              </h2>
            </div>
            <div className="flex space-x-4">
              <div className="bg-white/10 backdrop-blur-sm border border-white/10 px-6 py-4 rounded-2xl text-center min-w-[80px]">
                <p className="text-2xl font-black text-white italic">02</p>
                <p className="text-[10px] text-white/50 uppercase font-black">Days</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm border border-white/10 px-6 py-4 rounded-2xl text-center min-w-[80px]">
                <p className="text-2xl font-black text-white italic">14</p>
                <p className="text-[10px] text-white/50 uppercase font-black">Hrs</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm border border-white/10 px-6 py-4 rounded-2xl text-center min-w-[80px]">
                <p className="text-2xl font-black text-white italic">56</p>
                <p className="text-[10px] text-white/50 uppercase font-black">Mins</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {hotDeals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-black text-slate-900 italic tracking-tight">Trusted by Nairobi's Finest Creators</h2>
            <div className="w-24 h-1 bg-indigo-600 mx-auto mt-6 rounded-full" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-slate-50 p-10 rounded-[40px] relative overflow-hidden group">
                <div className="absolute -top-6 -right-6 w-24 h-24 bg-indigo-100 rounded-full opacity-50 transition-transform group-hover:scale-150" />
                <div className="flex space-x-1 text-orange-500 mb-6">
                  {[1, 2, 3, 4, 5].map(s => <Star key={s} size={14} fill="currentColor" />)}
                </div>
                <p className="text-slate-600 mb-8 font-light italic">"The quality of the ring lights here is unmatched. Finally found a store in Nairobi CBD that actually knows their tech!"</p>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-slate-200" />
                  <div>
                    <h5 className="font-bold text-slate-900">Nairobi Content Creator</h5>
                    <p className="text-xs text-slate-400">Verified Buyer</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
}
