import { useState, useEffect } from 'react';
import { db, collection, getDocs } from '../lib/firebase';
import { UserProfile } from '../types';
import { Users, Search, Mail, Calendar, Shield } from 'lucide-react';

export default function AdminCustomers() {
  const [customers, setCustomers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchCustomers = async () => {
      const querySnapshot = await getDocs(collection(db, 'users'));
      const custs = querySnapshot.docs.map(doc => doc.data() as UserProfile);
      setCustomers(custs);
      setLoading(false);
    };
    fetchCustomers();
  }, []);

  const filteredCustomers = customers.filter(c => 
    c.displayName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-12">
        <p className="text-indigo-600 text-xs font-black uppercase tracking-[0.2em] mb-2">CRM</p>
        <h1 className="text-4xl font-black text-slate-900 tracking-tight italic uppercase">Customer Directory</h1>
      </div>

      <div className="bg-white rounded-[40px] border border-slate-100 p-8 shadow-sm">
        <div className="relative mb-8">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search customers by name or email..."
            className="w-full h-14 pl-12 pr-6 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-indigo-600 transition-all font-medium"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-50">
                <th className="pb-4 text-xs font-black text-slate-400 uppercase tracking-widest pl-4">Customer</th>
                <th className="pb-4 text-xs font-black text-slate-400 uppercase tracking-widest">Email</th>
                <th className="pb-4 text-xs font-black text-slate-400 uppercase tracking-widest">Role</th>
                <th className="pb-4 text-xs font-black text-slate-400 uppercase tracking-widest">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredCustomers.map(customer => (
                <tr key={customer.uid} className="group hover:bg-slate-50 transition-colors">
                  <td className="py-6 pl-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold">
                        {customer.displayName[0]}
                      </div>
                      <span className="text-sm font-bold text-slate-900">{customer.displayName}</span>
                    </div>
                  </td>
                  <td className="py-6">
                    <div className="flex items-center space-x-2 text-sm text-slate-500 font-light">
                      <Mail size={14} className="text-slate-300" />
                      <span>{customer.email}</span>
                    </div>
                  </td>
                  <td className="py-6">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                      customer.role === 'admin' ? 'bg-red-50 text-red-600' : 'bg-slate-100 text-slate-500'
                    }`}>
                      {customer.role}
                    </span>
                  </td>
                  <td className="py-6">
                    <div className="flex items-center space-x-2 text-sm text-slate-400 font-medium">
                      <Calendar size={14} />
                      <span>{new Date(customer.createdAt).toLocaleDateString()}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
