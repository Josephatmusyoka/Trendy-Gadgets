import { motion } from 'motion/react';
import { Zap, Tag, Gift, Timer, MessageCircle } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { useState, useEffect } from 'react';
import { db, collection, getDocs, query, where } from '../lib/firebase';
import { Product } from '../types';

export default function Deals() {
  const [deals, setDeals] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDeals = async () => {
      try {
        const q = query(collection(db, 'products'), where('isHotDeals', '==', true));
        const snapshot = await getDocs(q);
        const prods = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
        setDeals(prods);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchDeals();
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pb-20"
    >
      {/* Banner */}
      <section className="bg-orange-600 py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="grid grid-cols-12 gap-4 animate-pulse">
            {Array.from({ length: 48 }).map((_, i) => (
              <Zap key={i} size={40} className="text-white transform rotate-12" />
            ))}
          </div>
        </div>
        <div className="container mx-auto px-4 relative z-10 flex flex-col md:flex-row items-center justify-between text-center md:text-left space-y-8 md:space-y-0">
          <div>
            <h1 className="text-5xl md:text-8xl font-black text-white italic tracking-tight leading-none uppercase">
               Flash <br /><span className="text-slate-900">Deals</span>
            </h1>
            <p className="text-orange-100 text-lg font-bold mt-4 uppercase tracking-[0.2em]">Exclusive Nairobi CBD Discounts</p>
          </div>
          <div className="flex space-x-6">
             <div className="text-center">
                <span className="block text-4xl md:text-6xl font-black text-white italic leading-none">02</span>
                <span className="text-[10px] text-orange-200 font-bold uppercase tracking-widest mt-2 block">Days</span>
             </div>
             <div className="text-center">
                <span className="block text-4xl md:text-6xl font-black text-white italic leading-none">14</span>
                <span className="text-[10px] text-orange-200 font-bold uppercase tracking-widest mt-2 block">Hours</span>
             </div>
             <div className="text-center">
                <span className="block text-4xl md:text-6xl font-black text-white italic leading-none">59</span>
                <span className="text-[10px] text-orange-200 font-bold uppercase tracking-widest mt-2 block">Mins</span>
             </div>
          </div>
        </div>
      </section>

      {/* Promotions */}
      <section className="container mx-auto px-4 py-20">
         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            <div className="bg-indigo-600 rounded-[50px] p-12 text-white relative overflow-hidden group">
               <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-110 transition-transform" />
               <Tag className="text-indigo-300 mb-6" size={40} />
               <h3 className="text-3xl font-black italic mb-4">First Purchase 10% OFF</h3>
               <p className="text-indigo-100 font-light text-lg mb-8">Use code <span className="font-black bg-indigo-500 px-3 py-1 rounded-lg">TRENDY10</span> at checkout for your first gadget buy.</p>
               <button className="h-14 px-10 bg-white text-indigo-600 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-slate-50 transition-all">Claim Now</button>
            </div>
            <div className="bg-slate-900 rounded-[50px] p-12 text-white relative overflow-hidden group">
               <div className="absolute bottom-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full translate-y-1/2 translate-x-1/2 group-hover:scale-110 transition-transform" />
               <Gift className="text-orange-500 mb-6" size={40} />
               <h3 className="text-3xl font-black italic mb-4 italic">Bento Box Bundles</h3>
               <p className="text-slate-400 font-light text-lg mb-8">Buy any Smart Watch and get 20% off any Earphone set. Perfect pair!</p>
               <button className="h-14 px-10 bg-orange-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-orange-700 transition-all">Shop Bundles</button>
            </div>
         </div>

         <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-slate-900 italic tracking-tight uppercase">Current Hot Deals</h2>
            <div className="w-24 h-1.5 bg-orange-500 mx-auto mt-6 rounded-full" />
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {deals.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
         </div>

         {/* Call to action */}
         <div className="mt-32 bg-slate-50 rounded-[60px] p-12 md:p-20 text-center border border-slate-100">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-8 italic uppercase tracking-tight">Stay ahead of the <span className="text-indigo-600 underline underline-offset-8">Future</span></h2>
            <p className="text-slate-500 text-lg font-light max-w-2xl mx-auto mb-12">
               Join our VIP broadcast list to get notified first about new gadget drops and exclusive monthly flash sales.
            </p>
            <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-4 max-w-lg mx-auto">
               <input 
                  type="email" 
                  placeholder="Your Email Address" 
                  className="w-full h-16 px-8 rounded-2xl bg-white border border-slate-200 outline-none focus:border-indigo-600 transition-all font-medium"
               />
               <button className="w-full md:w-auto h-16 px-10 bg-indigo-600 text-white rounded-2xl font-black uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100">
                  Notify Me
               </button>
            </div>
         </div>
      </section>
    </motion.div>
  );
}
