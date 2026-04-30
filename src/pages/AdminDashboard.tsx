import { motion } from 'motion/react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { LayoutDashboard, Box, Users, ShoppingBag, Plus, Search, TrendingUp, DollarSign } from 'lucide-react';
import { useEffect } from 'react';

export default function AdminDashboard() {
  const { user, isAdmin, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !isAdmin) {
      navigate('/');
    }
  }, [isAdmin, loading, navigate]);

  if (loading || !isAdmin) return null;

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar - Quick version inside page for now or separate component later */}
      <aside className="w-64 bg-white border-r border-slate-100 hidden lg:block sticky top-16 h-[calc(100vh-64px)] p-6">
        <nav className="space-y-2">
          <Link to="/admin" className="flex items-center space-x-3 p-4 bg-indigo-50 text-indigo-600 rounded-2xl font-bold">
            <LayoutDashboard size={20} />
            <span>Overview</span>
          </Link>
          <Link to="/admin/products" className="flex items-center space-x-3 p-4 text-slate-500 hover:bg-slate-50 rounded-2xl transition-all">
            <Box size={20} />
            <span>Products</span>
          </Link>
          <Link to="/admin/customers" className="flex items-center space-x-3 p-4 text-slate-500 hover:bg-slate-50 rounded-2xl transition-all">
            <Users size={20} />
            <span>Customers</span>
          </Link>
          <div className="flex items-center space-x-3 p-4 text-slate-300 cursor-not-allowed rounded-2xl transition-all">
            <ShoppingBag size={20} />
            <span>Orders (Soon)</span>
          </div>
        </nav>
      </aside>

      <main className="flex-1 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <p className="text-indigo-600 text-xs font-black uppercase tracking-[0.2em] mb-2">Management</p>
              <h1 className="text-4xl font-black text-slate-900 tracking-tight italic uppercase">Admin Dashboard</h1>
            </div>
            <div className="flex space-x-4">
              <Link to="/admin/products/add" className="h-12 px-6 bg-slate-900 text-white rounded-xl flex items-center space-x-2 font-bold hover:bg-slate-800 transition-all">
                <Plus size={20} />
                <span>Add Product</span>
              </Link>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              { label: 'Total Revenue', value: 'KES 245,000', icon: DollarSign, color: 'text-green-600', bg: 'bg-green-50' },
              { label: 'Total Orders', value: '1,284', icon: ShoppingBag, color: 'text-indigo-600', bg: 'bg-indigo-50' },
              { label: 'New Customers', value: '84', icon: Users, color: 'text-orange-600', bg: 'bg-orange-50' },
              { label: 'Store Ranking', value: '#1 Nairobi', icon: TrendingUp, color: 'text-red-600', bg: 'bg-red-50' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm"
              >
                <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center mb-4`}>
                  <stat.icon size={24} />
                </div>
                <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
                <p className="text-2xl font-black text-slate-900">{stat.value}</p>
              </motion.div>
            ))}
          </div>

          {/* Recent Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-white rounded-[40px] border border-slate-100 p-10 shadow-sm">
               <h2 className="text-2xl font-black text-slate-900 mb-8 italic uppercase tracking-tight">Recent Orders</h2>
               <div className="overflow-x-auto">
                 <table className="w-full text-left">
                   <thead>
                     <tr className="border-b border-slate-50">
                       <th className="pb-4 text-xs font-black text-slate-400 uppercase tracking-widest">Order ID</th>
                       <th className="pb-4 text-xs font-black text-slate-400 uppercase tracking-widest">Customer</th>
                       <th className="pb-4 text-xs font-black text-slate-400 uppercase tracking-widest">Amount</th>
                       <th className="pb-4 text-xs font-black text-slate-400 uppercase tracking-widest">Status</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-slate-50">
                     {[1, 2, 3, 4, 5].map(o => (
                       <tr key={o} className="group">
                         <td className="py-4 text-sm font-bold text-slate-900">#TG-202{o}</td>
                         <td className="py-4 text-sm text-slate-600">Customer Name {o}</td>
                         <td className="py-4 text-sm font-black text-slate-900">KES 12,500</td>
                         <td className="py-4">
                           <span className="px-3 py-1 rounded-full bg-green-50 text-green-600 text-[10px] font-black uppercase">Completed</span>
                         </td>
                       </tr>
                     ))}
                   </tbody>
                 </table>
               </div>
            </div>

            <div className="bg-white rounded-[40px] border border-slate-100 p-10 shadow-sm">
               <h2 className="text-2xl font-black text-slate-900 mb-8 italic uppercase tracking-tight">Best Sellers</h2>
               <div className="space-y-6">
                 {[1, 2, 3, 4].map(s => (
                   <div key={s} className="flex items-center space-x-4">
                     <div className="w-12 h-12 bg-slate-100 rounded-xl overflow-hidden">
                       <img src={`https://picsum.photos/seed/gadget${s}/100/100`} className="w-full h-full object-cover" referrerPolicy="no-referrer" alt="" />
                     </div>
                     <div className="flex-1">
                       <p className="text-sm font-bold text-slate-900 leading-none mb-1 text-ellipsis overflow-hidden whitespace-nowrap">Premium Smart Watch X</p>
                       <p className="text-xs text-slate-400 uppercase tracking-widest font-black">24 Sold</p>
                     </div>
                     <p className="text-sm font-black text-indigo-600 italic">KES 5,200</p>
                   </div>
                 ))}
               </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
