import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../contexts/AuthContext';
import { bookingsAPI, showsAPI } from '../../services/api';
import Loader from '../../components/Loader';
import { 
  Ticket, 
  Calendar, 
  Clock, 
  MapPin, 
  AlertCircle, 
  XCircle,
  CheckCircle2,
  User as UserIcon,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { useToast } from '../../components/Toast';

const UserDashboard = () => {
  const { user } = useAuth();
  const { success, error: showError } = useToast();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);

  const fetchBookings = async () => {
    if (!user?.id) return;
    try {
      setLoading(true);
      const response = await bookingsAPI.getUserBookings(user.id);
      setBookings(response.data || []);
    } catch (error) {
      console.error('Error fetching bookings:', error);
      showError('Failed to load your bookings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, [user]);

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Are you sure you want to cancel this booking?')) return;
    
    try {
      setCancellingId(bookingId);
      await bookingsAPI.cancel(bookingId);
      success('Booking cancelled successfully');
      fetchBookings(); // Refresh list
    } catch (error) {
      console.error('Error cancelling booking:', error);
      showError(error.response?.data?.message || 'Failed to cancel booking');
    } finally {
      setCancellingId(null);
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toUpperCase()) {
      case 'CONFIRMED': return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
      case 'CANCELLED': return 'text-rose-500 bg-rose-500/10 border-rose-500/20';
      case 'PENDING': return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
      default: return 'text-slate-400 bg-slate-400/10 border-slate-400/20';
    }
  };

  if (loading && bookings.length === 0) return <Loader fullScreen />;

  return (
    <div className="min-h-screen bg-slate-950 pt-32 pb-20 px-4">
      <div className="max-w-6xl mx-auto">
        
        {/* Profile Header */}
        <div className="relative mb-12 overflow-hidden rounded-[3rem] bg-slate-900 border border-slate-800 p-8 md:p-12">
           {/* Background Accents */}
           <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-[80px] -mr-32 -mt-32"></div>
           <div className="absolute bottom-0 left-0 w-64 h-64 bg-rose-500/5 rounded-full blur-[80px] -ml-32 -mb-32"></div>

           <div className="relative flex flex-col md:flex-row items-center gap-8">
              <div className="relative">
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-[2rem] bg-gradient-to-br from-indigo-500 to-rose-500 flex items-center justify-center shadow-2xl">
                  <UserIcon className="w-12 h-12 md:w-16 md:h-16 text-white" />
                </div>
                <div className="absolute -bottom-2 -right-2 p-2 bg-slate-950 rounded-xl border border-slate-800">
                  <ShieldCheck className="w-5 h-5 text-indigo-500" />
                </div>
              </div>

              <div className="text-center md:text-left flex-1">
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mb-2">
                  <h1 className="text-3xl md:text-4xl font-black text-white tracking-tighter">{user?.name}</h1>
                  <span className="px-3 py-1 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-black uppercase tracking-widest">
                    Verified Member
                  </span>
                </div>
                <p className="text-slate-400 font-medium">{user?.email}</p>
                
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 mt-6">
                   <div className="flex items-center gap-2">
                      <Ticket className="w-4 h-4 text-indigo-500" />
                      <span className="text-sm font-bold text-white">{bookings.length} Bookings</span>
                   </div>
                   <div className="flex items-center gap-2">
                      <Zap className="w-4 h-4 text-amber-500" />
                      <span className="text-sm font-bold text-white">450 Points</span>
                   </div>
                </div>
              </div>

              <div className="flex gap-4">
                 <button className="px-6 py-3 rounded-2xl bg-white text-slate-950 font-black text-xs uppercase tracking-widest hover:scale-105 transition-transform">
                   Edit Profile
                 </button>
              </div>
           </div>
        </div>

        {/* Bookings Section */}
        <div className="space-y-6">
           <div className="flex items-center justify-between px-4">
              <h2 className="text-2xl font-black text-white tracking-tight">MY BOOKINGS</h2>
              <div className="flex gap-2">
                <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-500 text-[10px] font-bold">
                   <AlertCircle className="w-3 h-3" />
                   Recent First
                </div>
              </div>
           </div>

           <AnimatePresence mode="popLayout">
             {bookings.length === 0 ? (
               <motion.div 
                 initial={{ opacity: 0 }}
                 animate={{ opacity: 1 }}
                 className="text-center py-20 bg-slate-900/50 rounded-[3rem] border border-slate-800 border-dashed"
               >
                 <Ticket className="w-16 h-16 text-slate-700 mx-auto mb-4" />
                 <h3 className="text-xl font-bold text-white">No tickets found</h3>
                 <p className="text-slate-500 mt-2">Your movie tickets will appear here once you book them.</p>
               </motion.div>
             ) : (
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 {bookings.map((booking, index) => (
                   <motion.div
                     key={booking.id}
                     initial={{ opacity: 0, scale: 0.95 }}
                     animate={{ opacity: 1, scale: 1 }}
                     transition={{ delay: index * 0.05 }}
                     className="group relative bg-slate-900 rounded-[2.5rem] border border-slate-800 overflow-hidden"
                   >
                     <div className="p-8">
                        <div className="flex justify-between items-start mb-6">
                           <div className={`px-4 py-1.5 rounded-full border text-[10px] font-black uppercase tracking-widest ${getStatusColor(booking.status)}`}>
                             {booking.status}
                           </div>
                           <span className="text-slate-600 text-[10px] font-bold uppercase tracking-[0.2em]">
                             ID: #{booking.id.toString().padStart(6, '0')}
                           </span>
                        </div>

                        <h3 className="text-xl font-black text-white mb-6">
                           Show ID: {booking.showId}
                        </h3>

                        <div className="grid grid-cols-2 gap-4 mb-8">
                           <div className="flex items-center gap-3 text-slate-400">
                             <Calendar className="w-4 h-4 text-indigo-500" />
                             <span className="text-xs font-bold uppercase tracking-wider">Show Date</span>
                           </div>
                           <div className="flex items-center gap-3 text-slate-400">
                             <Clock className="w-4 h-4 text-indigo-500" />
                             <span className="text-xs font-bold uppercase tracking-wider">Show Time</span>
                           </div>
                        </div>

                        <div className="flex items-center gap-4 pt-6 border-t border-slate-800/50">
                           {booking.status !== 'CANCELLED' && (
                             <button
                               onClick={() => handleCancelBooking(booking.id)}
                               disabled={cancellingId === booking.id}
                               className="flex-1 px-6 py-4 rounded-2xl bg-rose-500/10 hover:bg-rose-500 text-rose-500 hover:text-white border border-rose-500/20 font-black text-xs uppercase tracking-widest transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                             >
                               {cancellingId === booking.id ? (
                                 <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                               ) : (
                                 <XCircle className="w-4 h-4" />
                               )}
                               CANCEL TICKET
                             </button>
                           )}
                           <button className="p-4 rounded-2xl bg-slate-800 text-slate-400 hover:text-white transition-all">
                              <CheckCircle2 className="w-5 h-5" />
                           </button>
                        </div>
                     </div>
                   </motion.div>
                 ))}
               </div>
             )}
           </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;