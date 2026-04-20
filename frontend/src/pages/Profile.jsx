import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../components/Toast';
import { motion, AnimatePresence } from 'framer-motion';
import { bookingsAPI } from '../services/api';
import Loader from '../components/Loader';
import {
  User,
  Ticket,
  Clock,
  DollarSign,
  LogOut,
  MapPin,
  Calendar,
  ShieldCheck,
  Zap,
  QrCode,
  XCircle,
  CheckCircle2
} from 'lucide-react';

const Profile = () => {
  const { user, logout } = useAuth();
  const { success, error: showError } = useToast();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);

  const loadData = async () => {
    if (!user?.id) return;
    try {
      setLoading(true);
      const response = await bookingsAPI.getUserBookings(user.id);
      setBookings(response.data || []);
    } catch (err) {
      console.error("Profile error:", err);
      showError("Failed to load your bookings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [user]);

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;
    
    try {
      setCancellingId(bookingId);
      await bookingsAPI.cancel(bookingId);
      success('Booking cancelled successfully');
      loadData(); // Refresh
    } catch (err) {
      console.error('Error cancelling booking:', err);
      showError(err.response?.data?.message || 'Failed to cancel booking');
    } finally {
      setCancellingId(null);
    }
  };

  const handleLogout = () => {
    logout();
    window.location.href = "/login";
  };

  if (loading && bookings.length === 0) return <Loader fullScreen />;

  const stats = [
    { label: 'Total Bookings', value: bookings.length, icon: Ticket, color: 'text-indigo-400' },
    { label: 'Loyalty Points', value: bookings.filter(b => b.status !== 'CANCELLED').length * 50, icon: Zap, color: 'text-amber-400' },
    { label: 'Active Tickets', value: bookings.filter(b => b.status !== 'CANCELLED').length, icon: CheckCircle2, color: 'text-emerald-400' },
  ];

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 pt-24 pb-12 selection:bg-indigo-500/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Profile Header */}
        <div className="relative mb-12 rounded-[3rem] overflow-hidden bg-gradient-to-br from-indigo-600 to-indigo-900 p-8 md:p-12 shadow-2xl">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-[2rem] bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-4xl font-black text-white shadow-xl">
              {user?.name?.[0] || 'U'}
            </div>
            <div className="text-center md:text-left flex-1">
              <div className="flex flex-wrap justify-center md:justify-start items-center gap-3 mb-2">
                <h1 className="text-3xl md:text-5xl font-black tracking-tight">{user?.name}</h1>
                <span className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-bold uppercase tracking-widest flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-emerald-400" /> Premium Member
                </span>
              </div>
              <p className="text-indigo-100/70 text-lg">{user?.email}</p>
            </div>
            <button
              onClick={handleLogout}
              className="px-6 py-3 bg-white/10 hover:bg-rose-500/20 hover:text-rose-400 border border-white/10 rounded-2xl transition-all flex items-center gap-2 font-bold group"
            >
              <LogOut className="w-4 h-4 group-hover:translate-x-1 transition-transform" /> Sign Out
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card rounded-3xl p-6 border border-slate-800/50 flex items-center gap-5"
            >
              <div className={`p-4 rounded-2xl bg-slate-900/50 ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl font-black">{stat.value}</div>
                <div className="text-slate-500 text-xs font-bold uppercase tracking-widest">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bookings Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-black flex items-center gap-3 uppercase tracking-tighter">
                <Ticket className="text-indigo-500" /> My Tickets
              </h2>
            </div>

            {bookings.length === 0 ? (
              <div className="text-center py-20 glass-card rounded-[3rem] border border-slate-800/30">
                <div className="w-20 h-20 bg-slate-900 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Ticket className="w-8 h-8 text-slate-700" />
                </div>
                <h3 className="text-xl font-bold text-slate-500 mb-2">No tickets yet</h3>
                <p className="text-slate-600 mb-8 font-medium">Your cinematic adventures await. Ready to book your first show?</p>
                <button 
                  onClick={() => window.location.href = '/movies'}
                  className="px-8 py-4 bg-indigo-600 rounded-2xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-transform shadow-xl shadow-indigo-600/20"
                >
                  Explore Movies
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                <AnimatePresence mode="popLayout">
                  {bookings.map((b, i) => (
                    <motion.div
                      key={b.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ delay: i * 0.05 }}
                      className="group relative flex flex-col md:flex-row glass-card rounded-[2.5rem] overflow-hidden border border-slate-800/50 hover:border-indigo-500/30 transition-all shadow-2xl"
                    >
                      {/* Ticket Left: Movie Info */}
                      <div className="p-8 flex-1">
                        <div className="flex justify-between items-start mb-6">
                           <div className="flex items-center gap-2 text-indigo-400 text-[10px] font-black uppercase tracking-widest">
                             <Zap className="w-3 h-3" /> Ticket #{b.id.toString().padStart(6, '0')}
                           </div>
                           <div className={`px-3 py-1 rounded-full border text-[9px] font-black uppercase tracking-widest ${
                             b.status === 'CANCELLED' ? 'text-rose-500 bg-rose-500/10 border-rose-500/20' : 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20'
                           }`}>
                             {b.status}
                           </div>
                        </div>

                        <h3 className="text-2xl font-black mb-6 group-hover:text-indigo-400 transition-colors uppercase tracking-tight">
                           Show Instance {b.showId}
                        </h3>

                        <div className="grid grid-cols-2 gap-6 text-sm text-slate-400 font-medium">
                          <div className="flex items-center gap-3">
                            <div className="p-2 rounded-xl bg-slate-900 border border-slate-800">
                               <Calendar className="w-4 h-4 text-indigo-500" />
                            </div>
                            <span>{new Date(b.bookingTime).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                          </div>
                          <div className="flex items-center gap-3">
                            <div className="p-2 rounded-xl bg-slate-900 border border-slate-800">
                               <Clock className="w-4 h-4 text-indigo-500" />
                            </div>
                            <span>{new Date(b.bookingTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                          </div>
                        </div>
                        
                        {b.status !== 'CANCELLED' && (
                          <div className="mt-8 pt-6 border-t border-slate-800/50">
                            <button
                              onClick={() => handleCancelBooking(b.id)}
                              disabled={cancellingId === b.id}
                              className="flex items-center gap-2 text-rose-500 hover:text-white hover:bg-rose-500 px-4 py-2 rounded-xl border border-rose-500/20 transition-all font-black text-[10px] uppercase tracking-widest disabled:opacity-50"
                            >
                              {cancellingId === b.id ? (
                                <div className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                              ) : (
                                <XCircle className="w-3 h-3" />
                              )}
                              Cancel Booking
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Ticket Divider */}
                      <div className="hidden md:flex flex-col items-center justify-between py-6">
                        <div className="w-8 h-8 rounded-full bg-[#020617] -mt-10 border border-slate-800 shadow-inner"></div>
                        <div className="w-[1px] h-full border-r border-dashed border-slate-700/50"></div>
                        <div className="w-8 h-8 rounded-full bg-[#020617] -mb-10 border border-slate-800 shadow-inner"></div>
                      </div>

                      {/* Ticket Right: QR/Action */}
                      <div className="p-8 bg-slate-900/30 md:w-56 flex flex-col items-center justify-center border-t md:border-t-0 md:border-l border-slate-800/50 relative overflow-hidden">
                        {b.status !== 'CANCELLED' ? (
                          <>
                            <div className="relative group/qr">
                               <div className="absolute inset-0 bg-indigo-500 blur-xl opacity-0 group-hover/qr:opacity-20 transition-opacity"></div>
                               <div className="relative w-28 h-28 bg-white p-3 rounded-2xl mb-4 shadow-2xl transition-transform group-hover:scale-105">
                                 <QrCode className="w-full h-full text-slate-950" />
                               </div>
                            </div>
                            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Digital E-Ticket</span>
                          </>
                        ) : (
                          <div className="text-center opacity-50 grayscale">
                            <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-700">
                              <XCircle className="w-8 h-8 text-slate-600" />
                            </div>
                            <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Void Ticket</span>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>

          {/* Right Sidebar: Quick Actions */}
          <div className="space-y-6">
             <div className="glass-card rounded-[2.5rem] p-8 border border-slate-800/50 shadow-2xl">
                <h3 className="text-xl font-black mb-8 flex items-center gap-3 uppercase tracking-tighter">
                  <User className="text-indigo-500 w-5 h-5" /> Account Details
                </h3>
                <div className="space-y-8">
                  <div className="group">
                    <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.2em] mb-2 group-hover:text-indigo-400 transition-colors">Full Name</p>
                    <p className="font-black text-lg">{user?.name}</p>
                  </div>
                  <div className="group">
                    <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.2em] mb-2 group-hover:text-indigo-400 transition-colors">Email Address</p>
                    <p className="font-black text-lg truncate">{user?.email}</p>
                  </div>
                  <div className="group">
                    <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.2em] mb-2 group-hover:text-indigo-400 transition-colors">Member Since</p>
                    <p className="font-black text-lg">April 2026</p>
                  </div>
                  <button className="w-full py-4 bg-white/5 hover:bg-white/10 border border-white/5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all">
                    Edit Profile
                  </button>
                </div>
             </div>
             
             {/* Loyalty Ad */}
             <div className="relative rounded-[2.5rem] p-10 bg-gradient-to-br from-indigo-600/20 to-rose-600/20 border border-white/5 overflow-hidden group shadow-2xl">
                <div className="relative z-10">
                  <div className="p-3 bg-indigo-500 rounded-2xl w-fit mb-6 shadow-lg shadow-indigo-500/20">
                     <Zap className="w-6 h-6 text-white" />
                  </div>
                  <h4 className="text-2xl font-black mb-2 uppercase tracking-tighter">Premium Rewards</h4>
                  <p className="text-sm text-slate-400 mb-8 font-medium leading-relaxed">Book 2 more movies this month to unlock Gold Tier benefits.</p>
                  <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden mb-3 p-1">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '60%' }}
                      className="h-full bg-indigo-500 rounded-full shadow-[0_0_15px_rgba(99,102,241,0.5)]"
                    ></motion.div>
                  </div>
                  <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-indigo-400">
                     <span>Progress</span>
                     <span>60%</span>
                  </div>
                </div>
                {/* Decorative Circles */}
                <div className="absolute -top-12 -right-12 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl group-hover:bg-indigo-500/20 transition-all"></div>
                <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-rose-500/5 rounded-full blur-3xl group-hover:bg-rose-500/10 transition-all"></div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;