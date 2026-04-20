import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { showsAPI } from '../../services/api';
import Loader from '../../components/Loader';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Tv, 
  Ticket, 
  TrendingUp, 
  Info,
  ChevronRight
} from 'lucide-react';

const ShowsList = () => {
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const fetchShows = async () => {
      try {
        const response = await showsAPI.getAll();
        setShows(response.data || []);
      } catch (error) {
        console.error('Error fetching shows:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchShows();
  }, []);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  if (loading) return <Loader fullScreen />;

  return (
    <div className="min-h-screen bg-slate-950 pt-32 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-4"
            >
              <TrendingUp className="w-3 h-3" />
              Live Showtimes
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-black text-white tracking-tighter"
            >
              LATEST <span className="text-indigo-500">MOVIES</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-slate-400 mt-4 max-w-xl font-medium"
            >
              Discover the latest cinematic experiences. Book your favorite movie at a theater near you with our seamless scheduling system.
            </motion.p>
          </div>

          <div className="flex gap-2 p-1 bg-slate-900 rounded-2xl border border-slate-800">
            {['all', 'today', 'upcoming'].map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                  filter === tab 
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' 
                    : 'text-slate-500 hover:text-white'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Shows Grid */}
        {shows.length === 0 ? (
          <div className="text-center py-20 bg-slate-900/50 rounded-[3rem] border border-slate-800 border-dashed">
            <Tv className="w-16 h-16 text-slate-700 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white">No shows found</h3>
            <p className="text-slate-500 mt-2">Check back later for new showtimes.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {shows.map((show, index) => (
              <motion.div
                key={show.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="group relative bg-slate-900 rounded-[2.5rem] border border-slate-800 overflow-hidden hover:border-indigo-500/50 transition-all duration-500"
              >
                <div className="p-8 flex flex-col md:flex-row gap-8">
                  {/* Movie Info */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h2 className="text-2xl font-black text-white group-hover:text-indigo-400 transition-colors leading-tight mb-2">
                          {show.movie?.title}
                        </h2>
                        <span className="px-3 py-1 rounded-lg bg-slate-800 text-slate-400 text-[10px] font-bold uppercase tracking-widest">
                          {show.movie?.genre || 'Action / Drama'}
                        </span>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-black text-indigo-500">${show.price}</p>
                        <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Per Ticket</p>
                      </div>
                    </div>

                    <div className="space-y-4 mb-8">
                      <div className="flex items-center gap-3 text-slate-400">
                        <div className="p-2 rounded-xl bg-slate-800/50">
                          <MapPin className="w-4 h-4 text-indigo-500" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-white leading-none mb-1">
                            {show.screen?.theater?.theaterName || 'Grand Cinema'}
                          </p>
                          <p className="text-[10px] uppercase tracking-widest font-bold text-slate-500">
                            {show.screen?.theater?.city?.cityName || 'Downtown'}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 text-slate-400">
                        <div className="p-2 rounded-xl bg-slate-800/50">
                          <Calendar className="w-4 h-4 text-indigo-500" />
                        </div>
                        <p className="text-sm font-medium">{formatDate(show.showTime)}</p>
                      </div>

                      <div className="flex items-center gap-3 text-slate-400">
                        <div className="p-2 rounded-xl bg-slate-800/50">
                          <Clock className="w-4 h-4 text-indigo-500" />
                        </div>
                        <p className="text-sm font-medium">{formatTime(show.showTime)}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 pt-6 border-t border-slate-800/50">
                       <Link 
                        to={`/shows/${show.id}`}
                        className="flex-1 bg-white hover:bg-indigo-500 text-slate-950 hover:text-white px-8 py-4 rounded-2xl font-black text-sm transition-all duration-300 flex items-center justify-center gap-2 shadow-xl shadow-white/5"
                       >
                         <Info className="w-4 h-4" />
                         VIEW DETAILS
                       </Link>
                       <Link 
                        to={`/movies/${show.movie?.id}`}
                        className="p-4 rounded-2xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-all"
                       >
                         <Info className="w-5 h-5" />
                       </Link>
                    </div>
                  </div>

                  {/* Decorative Side */}
                  <div className="hidden md:block w-32 relative">
                    <div className="absolute inset-0 bg-gradient-to-b from-indigo-500/20 to-transparent rounded-3xl"></div>
                    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1">
                      <Tv className="w-6 h-6 text-indigo-500" />
                      <span className="text-[10px] font-black text-indigo-400 uppercase tracking-tighter">
                        {show.screen?.screenName}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ShowsList;
