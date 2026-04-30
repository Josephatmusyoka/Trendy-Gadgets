import { motion } from 'motion/react';
import { Target, Users, History, Award, CheckCircle2 } from 'lucide-react';

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pb-20"
    >
      {/* Hero */}
      <section className="relative py-32 bg-white overflow-hidden">
        <div className="absolute top-0 right-0 w-2/3 h-full bg-slate-50 -skew-x-12 translate-x-1/2" />
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl">
            <p className="text-indigo-600 text-xs font-black uppercase tracking-[0.3em] mb-6">Our Journey</p>
            <h1 className="text-6xl md:text-8xl font-black text-slate-900 tracking-tight leading-[0.85] mb-10 italic">
               Born in the <span className="text-indigo-600">Heart</span><br />
               of Nairobi.
            </h1>
            <p className="text-xl text-slate-600 font-light leading-relaxed mb-8 italic">
              Trendy Gadgets Nairobi started with a simple mission: to bring the most innovative, futuristic tech to the creators and professionals of Kenya.
            </p>
          </div>
        </div>
      </section>

      {/* Story & Image */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1">
               <div className="relative">
                  <div className="aspect-[4/5] bg-slate-100 rounded-[60px] overflow-hidden transform -rotate-3 transition-transform hover:rotate-0 duration-500">
                    <img 
                      src="https://images.unsplash.com/photo-1542744094-24638eff58bb?q=80&w=2071&auto=format&fit=crop" 
                      className="w-full h-full object-cover" 
                      alt="Our Shop Interior"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-indigo-600 rounded-[50px] p-10 flex flex-col justify-end text-white shadow-2xl">
                     <p className="text-4xl font-black italic mb-2">1st</p>
                     <p className="text-xs font-bold uppercase tracking-widest">Floor, Pioneer House</p>
                  </div>
               </div>
            </div>
            <div className="order-1 lg:order-2 space-y-10">
              <div>
                <h2 className="text-4xl font-black text-slate-900 tracking-tight mb-6 italic uppercase">Our Mission</h2>
                <p className="text-slate-600 font-light leading-relaxed text-lg">
                  At Trendy Gadgets, we believe that technology should empower, not complicate. We curate only the highest quality devices—from long-range walkie-talkies to professional surveillance systems—ensuring our customers always have an edge.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="flex items-start space-x-4">
                   <div className="w-12 h-12 bg-slate-900 text-white rounded-2xl flex items-center justify-center shrink-0">
                    <Award size={24} />
                   </div>
                   <div>
                     <h4 className="font-bold text-slate-900">Certified Tech</h4>
                     <p className="text-sm text-slate-500 font-light">100% genuine products with official manufacturer warranties.</p>
                   </div>
                </div>
                <div className="flex items-start space-x-4">
                   <div className="w-12 h-12 bg-slate-900 text-white rounded-2xl flex items-center justify-center shrink-0">
                    <Users size={24} />
                   </div>
                   <div>
                     <h4 className="font-bold text-slate-900">Expert Support</h4>
                     <p className="text-sm text-slate-500 font-light">Our team consists of tech enthusiasts ready to guide your purchase.</p>
                   </div>
                </div>
              </div>
              <div className="pt-10 border-t border-slate-100 italic font-medium text-slate-400">
                "We don't just sell gadgets; we provide tools for the next generation of Nairobi's innovators."
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-slate-900 text-white">
         <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
              <div>
                 <div className="w-20 h-20 bg-indigo-500/20 border border-indigo-500/30 rounded-3xl flex items-center justify-center mx-auto mb-8 text-indigo-400">
                    <Target size={32} />
                 </div>
                 <h3 className="text-2xl font-black mb-4 italic uppercase">Visionary</h3>
                 <p className="text-indigo-200/60 font-light">Always looking for the next breakthrough in consumer technology.</p>
              </div>
              <div>
                 <div className="w-20 h-20 bg-green-500/20 border border-green-500/30 rounded-3xl flex items-center justify-center mx-auto mb-8 text-green-400">
                    <CheckCircle2 size={32} />
                 </div>
                 <h3 className="text-2xl font-black mb-4 italic uppercase">Reliable</h3>
                 <p className="text-green-200/60 font-light">Ensuring every device meets our rigorous standards before it reaches you.</p>
              </div>
              <div>
                 <div className="w-20 h-20 bg-orange-500/20 border border-orange-500/30 rounded-3xl flex items-center justify-center mx-auto mb-8 text-orange-400">
                    <History size={32} />
                 </div>
                 <h3 className="text-2xl font-black mb-4 italic uppercase">Historic</h3>
                 <p className="text-orange-200/60 font-light">Proudly serving the Nairobi community from our CBD headquarters.</p>
              </div>
            </div>
         </div>
      </section>
    </motion.div>
  );
}
