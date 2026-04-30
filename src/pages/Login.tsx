import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { useAuth } from '../contexts/AuthContext';
import { Chrome, Mail, ArrowRight, Shield } from 'lucide-react';

export default function Login() {
  const { loginWithGoogle, user, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const from = (location.state as any)?.from?.pathname || "/";

  if (user && !loading) {
    navigate(from, { replace: true });
    return null;
  }

  const handleLogin = async () => {
    setIsLoggingIn(true);
    try {
      await loginWithGoogle();
      navigate(from, { replace: true });
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoggingIn(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-[80vh] flex items-center justify-center px-4"
    >
      <div className="max-w-md w-full bg-white rounded-[40px] shadow-2xl shadow-slate-200 border border-slate-100 p-10 md:p-16 text-center">
        <div className="w-20 h-20 bg-indigo-600 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-xl shadow-indigo-100">
           <Shield size={40} className="text-white" />
        </div>
        <h1 className="text-3xl font-black text-slate-900 mb-4 italic uppercase tracking-tight">Welcome Back</h1>
        <p className="text-slate-500 font-light mb-10">Sign in to manage your account or access the admin dashboard if you are a staff member.</p>
        
        <button
          onClick={handleLogin}
          disabled={isLoggingIn}
          className="w-full h-16 bg-white border-2 border-slate-100 rounded-2xl flex items-center justify-center space-x-4 hover:border-indigo-600 hover:bg-indigo-50/50 transition-all group disabled:opacity-50"
        >
          <Chrome size={24} className="text-indigo-600" />
          <span className="font-black text-slate-900 uppercase tracking-widest">Sign in with Google</span>
          <ArrowRight size={20} className="text-slate-300 group-hover:text-indigo-600 group-hover:translate-x-1 transition-all" />
        </button>

        <p className="mt-8 text-xs text-slate-400 font-bold uppercase tracking-widest">
          Secure Login Powered by Firebase
        </p>
      </div>
    </motion.div>
  );
}
