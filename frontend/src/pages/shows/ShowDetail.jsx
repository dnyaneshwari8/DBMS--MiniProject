import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { showsAPI } from '../../services/api';
import { useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../components/Toast';
import Loader from '../../components/Loader';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Ticket, 
  ChevronLeft,
  Star,
  Info,
  ShieldCheck,
  Tv
} from 'lucide-react';

const ShowDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { error } = useToast();
  
  const [show, setShow] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchShowDetails = async () => {
      try {
        setLoading(true);
        const response = await showsAPI.getById(id);
        setShow(response.data);
      } catch (err) {
        console.error('Error fetching show details:', err);
        error('Failed to load show details');
        navigate('/movies');
      } finally {
        setLoading(false);
      }
    };
    fetchShowDetails();
  }, [id]);

  const handleBookNow = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    navigate(`/booking/${show.id}`);
  };

  if (loading) return <Loader fullScreen />;
  if (!show) return null;

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className="min-h-screen bg-slate-950 pt-32 pb-20 px-4 selection:bg-indigo-500/30">
      <div className="max-w-6xl mx-auto">
        
        {/* Back Button */}
        <Link 
          to="/movies" 
          className="inline-flex items-center gap-2 text-slate-500 hover:text-white transition-colors mb-12 font-bold uppercase text-[10px] tracking-widest group"
        >
          <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 group-hover:border-indigo-500/50 transition-all">
            <ChevronLeft className="w-4 h-4" />
          </div>
          Back to Movies
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left: Poster & Highlights */}
          <div className="lg:col-span-4 space-y-8">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="relative aspect-[2/3] rounded-[3rem] overflow-hidden shadow-2xl shadow-indigo-500/10 border border-slate-800"
            >
              <img 
                src={show.movie?.poster || 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80'} 
                alt={show.movie?.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
              <div className="absolute bottom-8 left-8 right-8">
                <div className="flex gap-2">
                  <span className="px-3 py-1 rounded-lg bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest">
                    {show.movie?.genre}
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-white/10 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-widest">
                    HD / 4K
                  </span>
                </div>
              </div>
            </motion.div>

            <div className="p-8 rounded-[2.5rem] bg-slate-900 border border-slate-800">
               <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                 <Star className="w-4 h-4 text-amber-500" /> Movie Highlights
               </h3>
               <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500 text-xs font-bold uppercase tracking-widest">Rating</span>
                    <span className="text-white font-black">8.9 / 10</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500 text-xs font-bold uppercase tracking-widest">Duration</span>
                    <span className="text-white font-black">{show.movie?.duration} Min</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500 text-xs font-bold uppercase tracking-widest">Language</span>
                    <span className="text-white font-black">{show.movie?.language}</span>
                  </div>
               </div>
            </div>
          </div>

          {/* Right: Show Details & Booking */}
          <div className="lg:col-span-8 space-y-10">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter uppercase leading-none mb-6">
                {show.movie?.title}
              </h1>
              <p className="text-xl text-slate-400 font-medium leading-relaxed max-w-2xl mb-10">
                {show.movie?.description || "Experience the magic of cinema in a way you've never seen before. A masterpiece of storytelling and visual splendor."}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                 <div className="p-8 rounded-[2.5rem] bg-indigo-600/5 border border-indigo-500/10 hover:border-indigo-500/30 transition-all group">
                    <div className="flex items-center gap-4 mb-6">
                       <div className="p-3 rounded-2xl bg-indigo-600 text-white">
                          <MapPin className="w-6 h-6" />
                       </div>
                       <div>
                          <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.2em] mb-1">Location</p>
                          <h4 className="text-xl font-black text-white">{show.screen?.theater?.theaterName}</h4>
                       </div>
                    </div>
                    <p className="text-slate-400 text-sm font-medium">
                       {show.screen?.screenName} • {show.screen?.theater?.city?.cityName}
                    </p>
                 </div>

                 <div className="p-8 rounded-[2.5rem] bg-rose-600/5 border border-rose-500/10 hover:border-rose-500/30 transition-all group">
                    <div className="flex items-center gap-4 mb-6">
                       <div className="p-3 rounded-2xl bg-rose-600 text-white">
                          <Clock className="w-6 h-6" />
                       </div>
                       <div>
                          <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.2em] mb-1">Time & Date</p>
                          <h4 className="text-xl font-black text-white">{formatTime(show.showTime)}</h4>
                       </div>
                    </div>
                    <p className="text-slate-400 text-sm font-medium">
                       {formatDate(show.showTime)}
                    </p>
                 </div>
              </div>

              <div className="flex flex-col md:flex-row items-center gap-8 p-10 rounded-[3rem] bg-slate-900 border border-slate-800 relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl"></div>
                 
                 <div className="flex-1">
                    <div className="flex items-center gap-2 text-indigo-400 mb-2 font-black text-xs uppercase tracking-widest">
                       <Ticket className="w-4 h-4" /> Final Step
                    </div>
                    <h3 className="text-3xl font-black text-white">Ready for the Show?</h3>
                    <p className="text-slate-500 mt-2 font-medium">Secure your preferred seats now for the best viewing experience.</p>
                 </div>

                 <div className="flex flex-col items-center md:items-end gap-6">
                    <div className="text-center md:text-right">
                       <p className="text-4xl font-black text-white">${show.price}</p>
                       <p className="text-[10px] text-slate-500 font-black uppercase tracking-widest mt-1">Per Ticket</p>
                    </div>
                    <button 
                      onClick={handleBookNow}
                      className="px-12 py-5 bg-white hover:bg-indigo-600 text-slate-950 hover:text-white rounded-2xl font-black text-sm transition-all shadow-2xl active:scale-95 flex items-center gap-3"
                    >
                      <Ticket className="w-5 h-5" />
                      BOOK NOW
                    </button>
                 </div>
              </div>

              <div className="mt-12 flex flex-wrap gap-10">
                 <div className="flex items-center gap-3">
                    <ShieldCheck className="w-5 h-5 text-emerald-500" />
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Secure Payment</span>
                 </div>
                 <div className="flex items-center gap-3">
                    <Tv className="w-5 h-5 text-indigo-500" />
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Digital Ticket</span>
                 </div>
                 <div className="flex items-center gap-3">
                    <Info className="w-5 h-5 text-slate-600" />
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Instant Support</span>
                 </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShowDetail;
