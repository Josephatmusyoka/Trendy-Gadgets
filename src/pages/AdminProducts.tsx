import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { db, collection, getDocs, addDoc, updateDoc, deleteDoc, doc, handleFirestoreError, OperationType } from '../lib/firebase';
import { Product } from '../types';
import { Plus, Search, Edit2, Trash2, X, Upload, Save, ChevronLeft } from 'lucide-react';
import { formatPrice } from '../lib/utils';
import { CATEGORIES } from '../constants';

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Partial<Product> | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchProducts = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'products'));
      const prods = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
      setProducts(prods);
    } catch (error) {
       handleFirestoreError(error, OperationType.LIST, 'products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;

    try {
      if (editingProduct.id) {
        // Update
        const docRef = doc(db, 'products', editingProduct.id);
        await updateDoc(docRef, editingProduct);
      } else {
        // Create
        await addDoc(collection(db, 'products'), {
          ...editingProduct,
          createdAt: new Date().toISOString(),
          isHotDeals: editingProduct.isHotDeals || false,
          stockStatus: editingProduct.stockStatus || 'In Stock'
        });
      }
      setIsModalOpen(false);
      fetchProducts();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'products');
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await deleteDoc(doc(db, 'products', id));
      fetchProducts();
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, 'products');
    }
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex justify-between items-end mb-12">
        <div>
          <p className="text-indigo-600 text-xs font-black uppercase tracking-[0.2em] mb-2">Inventory</p>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight italic uppercase">Product Manager</h1>
        </div>
        <button
          onClick={() => { setEditingProduct({}); setIsModalOpen(true); }}
          className="h-12 px-6 bg-slate-900 text-white rounded-xl flex items-center space-x-2 font-bold hover:bg-slate-800 transition-all"
        >
          <Plus size={20} />
          <span>Add New Product</span>
        </button>
      </div>

      <div className="bg-white rounded-[40px] border border-slate-100 p-8 shadow-sm">
        <div className="relative mb-8">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search products by name or category..."
            className="w-full h-14 pl-12 pr-6 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:border-indigo-600 transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-50">
                <th className="pb-4 text-xs font-black text-slate-400 uppercase tracking-widest pl-4">Product</th>
                <th className="pb-4 text-xs font-black text-slate-400 uppercase tracking-widest">Category</th>
                <th className="pb-4 text-xs font-black text-slate-400 uppercase tracking-widest">Price</th>
                <th className="pb-4 text-xs font-black text-slate-400 uppercase tracking-widest">Status</th>
                <th className="pb-4 text-xs font-black text-slate-400 uppercase tracking-widest">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredProducts.map(product => (
                <tr key={product.id} className="group hover:bg-slate-50 transition-colors">
                  <td className="py-4 pl-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-xl bg-slate-100 overflow-hidden shrink-0">
                        <img src={product.image} className="w-full h-full object-cover" referrerPolicy="no-referrer" alt="" />
                      </div>
                      <span className="text-sm font-bold text-slate-900">{product.name}</span>
                    </div>
                  </td>
                  <td className="py-4 text-sm text-slate-500 uppercase tracking-widest text-[10px] font-black">
                    {product.category.replace('-', ' ')}
                  </td>
                  <td className="py-4 text-sm font-black text-slate-900">{formatPrice(product.price)}</td>
                  <td className="py-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                      product.stockStatus === 'In Stock' ? 'bg-green-50 text-green-600' : 'bg-orange-50 text-orange-600'
                    }`}>
                      {product.stockStatus}
                    </span>
                  </td>
                  <td className="py-4">
                    <div className="flex space-x-2">
                       <button
                         onClick={() => { setEditingProduct(product); setIsModalOpen(true); }}
                         className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
                       >
                         <Edit2 size={16} />
                       </button>
                       <button
                         onClick={() => handleDelete(product.id)}
                         className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                       >
                         <Trash2 size={16} />
                       </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Product Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-[40px] shadow-2xl p-10 overflow-y-auto max-h-[90vh]"
            >
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-black text-slate-900 italic uppercase">
                  {editingProduct?.id ? 'Edit Product' : 'Add New Product'}
                </h2>
                <button onClick={() => setIsModalOpen(false)} className="p-2 text-slate-400 hover:text-slate-900">
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleSave} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Product Name</label>
                  <input
                    required
                    className="w-full h-14 px-6 bg-slate-50 border border-slate-100 rounded-2xl focus:border-indigo-600 outline-none transition-all"
                    value={editingProduct?.name || ''}
                    onChange={e => setEditingProduct({...editingProduct!, name: e.target.value})}
                  />
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Price (KES)</label>
                    <input
                      required
                      type="number"
                      className="w-full h-14 px-6 bg-slate-50 border border-slate-100 rounded-2xl focus:border-indigo-600 outline-none transition-all"
                      value={editingProduct?.price || ''}
                      onChange={e => setEditingProduct({...editingProduct!, price: Number(e.target.value)})}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Category</label>
                    <select
                      required
                      className="w-full h-14 px-6 bg-slate-50 border border-slate-100 rounded-2xl focus:border-indigo-600 outline-none transition-all"
                      value={editingProduct?.category || ''}
                      onChange={e => setEditingProduct({...editingProduct!, category: e.target.value})}
                    >
                      <option value="">Select Category</option>
                      {CATEGORIES.map(c => <option key={c.slug} value={c.slug}>{c.name}</option>)}
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Image URL</label>
                  <input
                    required
                    className="w-full h-14 px-6 bg-slate-50 border border-slate-100 rounded-2xl focus:border-indigo-600 outline-none transition-all"
                    value={editingProduct?.image || ''}
                    onChange={e => setEditingProduct({...editingProduct!, image: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Description</label>
                  <textarea
                    required
                    rows={4}
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:border-indigo-600 outline-none transition-all resize-none"
                    value={editingProduct?.description || ''}
                    onChange={e => setEditingProduct({...editingProduct!, description: e.target.value})}
                  />
                </div>

                <div className="flex items-center space-x-6">
                   <div className="flex items-center space-x-3">
                     <input 
                       type="checkbox" 
                       id="hotDeals" 
                       className="w-5 h-5 rounded accent-indigo-600"
                       checked={editingProduct?.isHotDeals || false}
                       onChange={e => setEditingProduct({...editingProduct!, isHotDeals: e.target.checked})}
                     />
                     <label htmlFor="hotDeals" className="text-sm font-bold text-slate-900 italic">Mark as Hot Deal</label>
                   </div>
                   <div className="flex-1 space-y-2">
                      <select
                        className="w-full h-12 px-4 bg-slate-50 border border-slate-100 rounded-xl outline-none"
                        value={editingProduct?.stockStatus || 'In Stock'}
                        onChange={e => setEditingProduct({...editingProduct!, stockStatus: e.target.value as any})}
                      >
                         <option value="In Stock">In Stock</option>
                         <option value="Limited Stock">Limited Stock</option>
                         <option value="Out of Stock">Out of Stock</option>
                      </select>
                   </div>
                </div>

                <button
                  type="submit"
                  className="w-full h-16 bg-slate-900 text-white rounded-2xl font-black uppercase tracking-widest flex items-center justify-center space-x-2 shadow-xl shadow-slate-200"
                >
                  <Save size={20} />
                  <span>Save Product</span>
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
