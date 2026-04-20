import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { moviesAPI, showsAPI, theatersAPI } from '../../services/api';
import { useBooking } from '../../contexts/BookingContext';
import { useToast } from '../../components/Toast';
import { useAuth } from '../../contexts/AuthContext';
import Loader from '../../components/Loader';
import { 
  Star, 
  Clock, 
  Calendar, 
  MapPin, 
  Play, 
  Heart, 
  Share2,
  ChevronLeft,
  Ticket,
  Zap,
  Info
} from 'lucide-react';

const MovieDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { selectShow } = useBooking();
  const { isAuthenticated } = useAuth();
  const { success, error } = useToast();
  
  const [movie, setMovie] = useState(null);
  const [shows, setShows] = useState([]);
  const [theaters, setTheaters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const loadMovieData = async () => {
      try {
        setLoading(true);
        const [movieRes, showsRes, theatersRes] = await Promise.all([
          moviesAPI.getById(id),
          showsAPI.getAll(),
          theatersAPI.getAll()
        ]);

        setMovie(movieRes.data);
        const movieShows = (showsRes.data || []).filter(show => show.movieId === parseInt(id));
        setShows(movieShows);
        setTheaters(theatersRes.data || []);
      } catch (err) {
        error('Failed to load movie details');
      } finally {
        setLoading(false);
      }
    };
    loadMovieData();
  }, [id]);

  const handleBookNow = (show) => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    selectShow(show);
    navigate(`/booking/${show.id}`);
  };

  const getShowsByTheater = () => {
    const filtered = shows.filter(s => new Date(s.startTime).toISOString().split('T')[0] === selectedDate);
    const groups = {};
    filtered.forEach(s => {
      const tId = s.theaterId;
      if (!groups[tId]) groups[tId] = [];
      groups[tId].push(s);
    });
    return groups;
  };

  if (loading) return <Loader fullScreen />;
  if (!movie) return <div className="min-h-screen flex items-center justify-center text-white font-black text-2xl uppercase tracking-tighter">Movie Disappeared from Universe</div>;

  const showsByTheater = getShowsByTheater();
  const availableDates = [...new Set(shows.map(s => new Date(s.startTime).toISOString().split('T')[0]))].sort();

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 selection:bg-indigo-500/30">
      
      {/* Immersive Hero Header */}
      <div className="relative h-[70vh] w-full overflow-hidden">
        <motion.div 
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.6 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0"
        >
          <img 
            src={movie.poster || 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80'} 
            className="w-full h-full object-cover blur-sm"
            alt="Backdrop"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/40 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#020617] via-transparent to-[#020617]"></div>
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-end pb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row items-end gap-10"
          >
            {/* Poster Card */}
            <div className="hidden md:block w-72 aspect-[2/3] rounded-[2.5rem] overflow-hidden shadow-2xl shadow-indigo-500/20 border border-white/10 group">
              <img 
                src={movie.poster} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                alt={movie.title}
              />
            </div>

            {/* Info */}
            <div className="flex-1 space-y-6">
              <div className="flex flex-wrap gap-3">
                <span className="px-4 py-1.5 rounded-full bg-indigo-600/20 border border-indigo-500/30 text-indigo-400 text-xs font-black uppercase tracking-widest">{movie.genre}</span>
                <span className="px-4 py-1.5 rounded-full bg-rose-600/20 border border-rose-500/30 text-rose-400 text-xs font-black uppercase tracking-widest">{movie.language}</span>
                <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-500 text-xs font-black uppercase tracking-widest">
                  <Star className="w-3 h-3 fill-current" /> {movie.rating || '8.5'}
                </div>
              </div>

              <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-tight uppercase">
                {movie.title}
              </h1>

              <div className="flex flex-wrap items-center gap-6 text-slate-400 font-bold">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-indigo-500" />
                  <span>{movie.duration} Minutes</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-indigo-500" />
                  <span>Rel: {new Date(movie.releaseDate).getFullYear()}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-5 h-5 text-indigo-500" />
                  <span>Now Showing</span>
                </div>
              </div>
              
              <div className="flex gap-4 pt-4">
                <button 
                  onClick={() => document.getElementById('showtimes').scrollIntoView({ behavior: 'smooth' })}
                  className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-black flex items-center gap-3 transition-all active:scale-95 shadow-xl shadow-indigo-500/20"
                >
                  <Ticket className="w-6 h-6" /> BOOK TICKETS
                </button>
                <button 
                  onClick={() => setIsFavorite(!isFavorite)}
                  className={`p-4 rounded-2xl border transition-all ${isFavorite ? 'bg-rose-500 border-rose-500 text-white' : 'bg-white/5 border-white/10 text-white hover:bg-white/10'}`}
                >
                  <Heart className={`w-6 h-6 ${isFavorite ? 'fill-current' : ''}`} />
                </button>
                <button className="p-4 rounded-2xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-all">
                  <Share2 className="w-6 h-6" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          
          {/* Left: Synopsis & Details */}
          <div className="lg:col-span-2 space-y-12">
            <section>
              <h2 className="text-2xl font-black mb-6 flex items-center gap-3 uppercase tracking-tight">
                <div className="w-1.5 h-8 bg-indigo-500 rounded-full"></div> Synopsis
              </h2>
              <p className="text-lg text-slate-400 leading-relaxed font-medium">
                {movie.description || "In a world of constant motion, this story explores the boundaries of human emotion and the strength found in unexpected places. A journey through the cinematic lens that promises to leave you breathless and inspired."}
              </p>
            </section>

            <section id="showtimes" className="pt-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
                <h2 className="text-2xl font-black flex items-center gap-3 uppercase tracking-tight">
                  <div className="w-1.5 h-8 bg-rose-500 rounded-full"></div> Available Showtimes
                </h2>
                <div className="flex gap-2 overflow-x-auto pb-2 custom-scrollbar">
                  {availableDates.map(date => (
                    <button
                      key={date}
                      onClick={() => setSelectedDate(date)}
                      className={`px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                        selectedDate === date 
                          ? 'bg-indigo-600 text-white shadow-lg' 
                          : 'bg-slate-900 border border-slate-800 text-slate-500 hover:text-slate-300'
                      }`}
                    >
                      {new Date(date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                    </button>
                  ))}
                </div>
              </div>

              {Object.keys(showsByTheater).length > 0 ? (
                <div className="space-y-8">
                  {Object.entries(showsByTheater).map(([tId, tShows]) => (
                    <motion.div 
                      key={tId}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      className="glass-card rounded-[2.5rem] p-8 border border-slate-800/50"
                    >
                      <div className="flex items-center justify-between mb-8 pb-6 border-b border-slate-800/50">
                        <div className="flex items-center gap-4">
                          <div className="p-3 bg-indigo-500/10 rounded-2xl text-indigo-500">
                            <MapPin className="w-6 h-6" />
                          </div>
                          <div>
                            <h3 className="text-xl font-bold">{theaters.find(t => t.id === parseInt(tId))?.name || 'Cinema Hall'}</h3>
                            <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1">Premium Surround Sound</p>
                          </div>
                        </div>
                        <div className="hidden md:flex gap-4">
                           <span className="flex items-center gap-1 text-[10px] font-black text-emerald-500 uppercase tracking-widest"><div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div> Selling Fast</span>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-4">
                        {tShows.map(show => (
                          <motion.button
                            key={show.id}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleBookNow(show)}
                            className="group relative flex flex-col items-center gap-1 px-8 py-5 rounded-[1.5rem] bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition-all overflow-hidden"
                          >
                            <span className="text-2xl font-black text-white group-hover:text-indigo-400 transition-colors">
                              {new Date(show.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">₹{show.price}</span>
                            <div className="absolute inset-0 bg-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                          </motion.button>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="p-20 text-center glass-card rounded-[2.5rem] border border-slate-800/30">
                  <Calendar className="w-12 h-12 mx-auto mb-6 text-slate-700" />
                  <h3 className="text-xl font-bold text-slate-500">No shows on this date</h3>
                  <p className="text-slate-600 mt-2">Try selecting another day in the cinematic calendar.</p>
                </div>
              )}
            </section>
          </div>

          {/* Right: Cast & More */}
          <div className="space-y-8">
             <div className="glass-card rounded-[2.5rem] p-8">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                  <Info className="text-indigo-500 w-5 h-5" /> Information
                </h3>
                <div className="space-y-6">
                  <div>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">Director</p>
                    <p className="font-bold text-slate-200">Christopher Nolan</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">Cast</p>
                    <p className="font-bold text-slate-200">Cillian Murphy, Emily Blunt, Robert Downey Jr.</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">Production</p>
                    <p className="font-bold text-slate-200">Universal Pictures</p>
                  </div>
                </div>
             </div>

             <div className="relative rounded-[2.5rem] p-8 bg-gradient-to-br from-indigo-600/10 to-rose-600/10 border border-slate-800/50 overflow-hidden group">
                <div className="relative z-10 text-center">
                  <Heart className="w-8 h-8 text-rose-500 mx-auto mb-4 animate-pulse" />
                  <h4 className="text-lg font-bold mb-2">Member Exclusive</h4>
                  <p className="text-xs text-slate-400 mb-6">Earn double points on every ticket booked for this movie!</p>
                  <button className="w-full py-3 bg-white text-[#020617] rounded-xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-transform">
                    Claim Reward
                  </button>
                </div>
                <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/10 rounded-full blur-2xl group-hover:bg-rose-500/20 transition-all"></div>
             </div>
          </div>
        </div>
      </div>
      
      {/* Scroll to Back Button */}
      <button 
        onClick={() => navigate('/movies')}
        className="fixed bottom-8 left-8 p-4 bg-slate-900/50 backdrop-blur-xl border border-slate-800 rounded-2xl text-slate-400 hover:text-white transition-all shadow-2xl z-40 group"
      >
        <ChevronLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
      </button>
    </div>
  );
};

export default MovieDetail;
