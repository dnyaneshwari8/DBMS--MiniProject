import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../components/Toast';
import { 
  User, 
  Mail, 
  Lock, 
  ChevronRight,
  ShieldPlus
} from 'lucide-react';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'USER' // Send string role
  });
  
  const { register, loading } = useAuth();
  const { success, error: showError } = useToast();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      showError('Passwords do not match');
      return;
    }

    try {
      // Create the DTO structure the backend expects
      const registrationData = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        role: formData.role
      };

      const result = await register(registrationData);
      if (result.success) {
        success('Registration successful! Please login.');
        setTimeout(() => navigate('/login'), 2000);
      } else {
        showError(result.error || 'Registration failed');
      }
    } catch (err) {
      showError('An unexpected error occurred');
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-tr from-[#020617] via-indigo-950/10 to-[#020617]"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-xl"
      >
        <div className="text-center mb-10">
          <div className="inline-block p-4 bg-indigo-600 rounded-3xl shadow-2xl mb-6">
            <ShieldPlus className="h-10 w-10 text-white" />
          </div>
          <h1 className="text-4xl font-black text-white tracking-tight mb-2 uppercase">Create Account</h1>
          <p className="text-slate-500 font-bold text-sm tracking-widest uppercase">Join CinemaWorld Pro Today</p>
        </div>

        <div className="glass-card rounded-[3rem] p-10 md:p-12 border border-white/5 backdrop-blur-3xl shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="relative group md:col-span-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-4 mb-2 block">Full Name</label>
                <div className="relative">
                   <User className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600 group-focus-within:text-indigo-500 transition-colors" />
                   <input
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-slate-900/50 border border-slate-800 focus:border-indigo-500/50 rounded-2xl py-4 pl-14 pr-6 text-white placeholder-slate-600 transition-all outline-none"
                    placeholder="Enter your full name"
                  />
                </div>
              </div>

              <div className="relative group md:col-span-2">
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
                    type="password"
                    required
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full bg-slate-900/50 border border-slate-800 focus:border-indigo-500/50 rounded-2xl py-4 pl-14 pr-6 text-white placeholder-slate-600 transition-all outline-none"
                    placeholder="Create password"
                  />
                </div>
              </div>

              <div className="relative group">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-4 mb-2 block">Confirm Password</label>
                <div className="relative">
                   <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-600 group-focus-within:text-indigo-500 transition-colors" />
                   <input
                    name="confirmPassword"
                    type="password"
                    required
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="w-full bg-slate-900/50 border border-slate-800 focus:border-indigo-500/50 rounded-2xl py-4 pl-14 pr-6 text-white placeholder-slate-600 transition-all outline-none"
                    placeholder="Repeat password"
                  />
                </div>
              </div>
            </div>

            <div className="p-4 bg-slate-900/80 rounded-2xl border border-slate-800/50">
              <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-2">Account Type</p>
              <div className="flex gap-4">
                {['USER', 'OWNER'].map((role) => (
                  <label key={role} className="flex-1 flex items-center gap-3 p-3 rounded-xl bg-slate-950 border border-slate-800 cursor-pointer hover:border-indigo-500/30 transition-all group">
                    <input 
                      type="radio" 
                      name="role" 
                      value={role} 
                      checked={formData.role === role}
                      onChange={(e) => setFormData(prev => ({ ...prev, role: e.target.value }))}
                      className="w-4 h-4 text-indigo-500 bg-slate-900 border-slate-800 focus:ring-0" 
                    />
                    <span className="text-xs font-black text-slate-400 group-hover:text-white transition-colors">{role}</span>
                  </label>
                ))}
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
                  <ChevronRight className="w-6 h-6" />
                  CREATE ACCOUNT
                </>
              )}
            </button>

            <p className="text-center text-sm text-slate-500 font-medium">
              Already have an account? <Link to="/login" className="text-indigo-400 font-black hover:underline ml-1">Login here</Link>
            </p>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;