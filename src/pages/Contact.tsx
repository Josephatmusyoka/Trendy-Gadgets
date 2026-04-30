import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, MessageSquare, Send } from 'lucide-react';

export default function Contact() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pb-20"
    >
      <section className="bg-slate-900 pt-20 pb-32 relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-5xl md:text-7xl font-black text-white italic tracking-tight mb-6">Get In <span className="text-indigo-400">Touch</span></h1>
          <p className="text-indigo-200 text-lg font-light max-w-2xl mx-auto italic">
            Have questions about our gadgets? Visit us in Nairobi CBD or send us a message below.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 -mt-16 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Methods */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-8 rounded-[40px] shadow-xl shadow-slate-200 border border-slate-100">
               <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mb-6 font-bold shadow-sm">
                <MapPin size={24} />
               </div>
               <h3 className="text-xl font-black text-slate-900 mb-2 uppercase tracking-tight italic">Our Location</h3>
               <p className="text-slate-500 text-sm font-light">Nairobi CBD, Tom Mboya Street, Pioneer House, 1st Floor, Room 10</p>
            </div>
            <div className="bg-white p-8 rounded-[40px] shadow-xl shadow-slate-200 border border-slate-100">
               <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center text-green-600 mb-6 font-bold shadow-sm">
                <Phone size={24} />
               </div>
               <h3 className="text-xl font-black text-slate-900 mb-2 uppercase tracking-tight italic">Call Us</h3>
               <p className="text-slate-500 text-sm font-light uppercase tracking-[0.1em] font-bold">Main: +254 700 000 000</p>
               <p className="text-slate-500 text-sm font-light uppercase tracking-[0.1em] font-bold">Support: +254 711 111 111</p>
            </div>
            <div className="bg-white p-8 rounded-[40px] shadow-xl shadow-slate-200 border border-slate-100">
               <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mb-6 font-bold shadow-sm">
                <Clock size={24} />
               </div>
               <h3 className="text-xl font-black text-slate-900 mb-2 uppercase tracking-tight italic">Working Hours</h3>
               <p className="text-slate-500 text-sm font-light">Mon - Sat: 8:00 AM - 7:00 PM</p>
               <p className="text-slate-500 text-sm font-light">Sunday: Closed</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white p-10 md:p-16 rounded-[40px] shadow-2xl shadow-slate-200 border border-slate-100 h-full">
              <h2 className="text-3xl font-black text-slate-900 mb-10 italic">Send us an Inquiry</h2>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="Your Name" 
                      className="w-full h-14 px-6 rounded-2xl bg-slate-50 border border-slate-100 focus:border-indigo-600 outline-none transition-all font-medium text-slate-900"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Phone Number</label>
                    <input 
                      type="tel" 
                      placeholder="+254..." 
                      className="w-full h-14 px-6 rounded-2xl bg-slate-50 border border-slate-100 focus:border-indigo-600 outline-none transition-all font-medium text-slate-900"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Service/Product of Interest</label>
                    <select className="w-full h-14 px-6 rounded-2xl bg-slate-50 border border-slate-100 focus:border-indigo-600 outline-none transition-all font-medium text-slate-900 appearance-none cursor-pointer">
                      <option>Select a category</option>
                      <option>Walkie Talkies</option>
                      <option>Security Cameras</option>
                      <option>Smart Watches</option>
                      <option>Photography Gear</option>
                    </select>
                </div>
                <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Message</label>
                    <textarea 
                      placeholder="How can we help you?"
                      rows={5}
                      className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:border-indigo-600 outline-none transition-all font-medium text-slate-900 resize-none"
                    />
                </div>
                <button className="w-full h-16 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest flex items-center justify-center space-x-3 hover:bg-slate-800 transition-all shadow-xl shadow-slate-200">
                  <Send size={18} />
                  <span>Send Message</span>
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="mt-20 h-[500px] bg-slate-100 rounded-[50px] overflow-hidden border border-slate-100 relative group">
          <div className="absolute inset-0 grayscale group-hover:grayscale-0 transition-all duration-700">
             <img 
               src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=2066&auto=format&fit=crop" 
               className="w-full h-full object-cover" 
               alt="Nairobi Map Placeholder"
               referrerPolicy="no-referrer"
             />
          </div>
          <div className="absolute inset-0 bg-indigo-600/10 pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-8 py-6 rounded-[30px] shadow-2xl text-center border border-indigo-100">
             <MapPin size={40} className="text-red-500 mx-auto mb-4" />
             <h4 className="font-black text-slate-900 uppercase italic">Trendy Gadgets CBD</h4>
             <p className="text-[10px] text-slate-400 font-bold tracking-widest mt-1">TOM MBOYA ST, NAIROBI</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
