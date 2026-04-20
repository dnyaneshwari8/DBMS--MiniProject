import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../components/Toast';
import { 
  Eye, 
  EyeOff, 
  Mail, 
  Lock, 
  ShieldCheck,
  ArrowRight
} from 'lucide-react';

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  
  const { login, loading } = useAuth();
  const { success, error: showError } = useToast();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const result = await login(formData);
      if (result.success) {
        success('Login successful! Welcome back.');
        setTimeout(() => {
          const user = JSON.parse(localStorage.getItem('user'));
          if (user?.role?.name === 'ADMIN') navigate('/admin/dashboard');
          else if (user?.role?.name === 'OWNER') navigate('/owner/dashboard');
          else navigate('/profile'); // Redirect to profile as requested earlier
        }, 1500);
      } else {
        showError(result.error || 'Invalid email or password');
      }
    } catch (err) {
      showError('An unexpected error occurred');
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#020617] via-indigo-950/10 to-[#020617]"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative z-10 w-full max-w-lg"
      >
        <div className="text-center mb-10">
          <div className="inline-block p-4 bg-indigo-600 rounded-3xl shadow-2xl mb-6">
            <ShieldCheck className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl font-black text-white tracking-tight mb-2 uppercase">Welcome Back</h1>
          <p className="text-slate-500 font-bold text-sm tracking-widest uppercase">Login to CinemaWorld Pro</p>
        </div>

        <div className="glass-card rounded-[3rem] p-10 md:p-12 border border-white/5 backdrop-blur-3xl shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-6">
              <div className="relative group">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-4 mb-2 block">Email Address</label>
                <div className="relative">
                   <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600 group-focus-within:text-indigo-500 transition-colors" />
                   <input
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-slate-900/50 border border-slate-800 focus:border-indigo-500/50 rounded-2xl py-4 pl-14 pr-6 text-white placeholder-slate-600 transition-all outline-none"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div className="relative group">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-4 mb-2 block">Password</label>
                <div className="relative">
                   <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600 group-focus-within:text-indigo-500 transition-colors" />
                   <input
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full bg-slate-900/50 border border-slate-800 focus:border-indigo-500/50 rounded-2xl py-4 pl-14 pr-14 text-white placeholder-slate-600 transition-all outline-none"
                    placeholder="Enter your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-5 top-1/2 -translate-y-1/2 text-slate-600 hover:text-white transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-black text-lg transition-all flex items-center justify-center gap-3 shadow-xl shadow-indigo-500/20 active:scale-[0.98] disabled:opacity-50"
            >
              {loading ? (
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  <ArrowRight className="w-6 h-6" />
                  LOGIN
                </>
              )}
            </button>

            <p className="text-center text-sm text-slate-500 font-medium">
              Don't have an account? <Link to="/register" className="text-indigo-400 font-black hover:underline ml-1">Register here</Link>
            </p>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
