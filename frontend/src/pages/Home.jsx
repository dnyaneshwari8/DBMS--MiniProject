import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { moviesAPI, showsAPI, theatersAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { useBooking } from '../contexts/BookingContext';
import { useToast } from '../components/Toast';
import MovieCard from '../components/MovieCard';
import Loader from '../components/Loader';
import { 
  Play, 
  Star, 
  TrendingUp, 
  ChevronRight,
  Film,
  Users,
  Sparkles,
  Zap
} from 'lucide-react';

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [shows, setShows] = useState([]);
  const [theaters, setTheaters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const { isAuthenticated, user } = useAuth();
  const { selectShow } = useBooking();

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        const [moviesRes, showsRes, theatersRes] = await Promise.all([
          moviesAPI.getAll(),
          showsAPI.getAll(),
          theatersAPI.getAll()
        ]);

        setMovies(moviesRes.data);
        setShows(showsRes.data);
        setTheaters(theatersRes.data);
        setError(null);
      } catch (err) {
        setError('Failed to connect to the cinema network');
        console.error('Error loading home data:', err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const handleQuickBook = (show) => {
    if (!isAuthenticated) {
      window.location.href = '/login';
      return;
    }
    selectShow(show);
    window.location.href = `/booking/${show.id}`;
  };

  if (loading) return <Loader fullScreen />;

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 selection:bg-indigo-500/30">
      {/* Cinematic Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="/c:/Users/Dnt/.gemini/antigravity/brain/0bd463c1-ef8c-4f63-a1ee-17588c358037/cinematic_movie_background_1776693574652.png" 
            alt="Cinema background"
            className="w-full h-full object-cover opacity-60 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/40 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#020617] via-transparent to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-6"
            >
              <Zap className="w-3 h-3" /> Experience the Future of Cinema
            </motion.div>
            
            <h1 className="text-5xl md:text-8xl font-black mb-6 leading-tight tracking-tight">
              CINEMA <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-rose-400">WORLD</span> PRO
            </h1>
            
            <p className="text-xl md:text-2xl mb-10 text-slate-400 leading-relaxed max-w-xl">
              Immerse yourself in stories that matter. Book your premium experience in seconds with the world's most advanced cinema platform.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Link
                to="/movies"
                className="group relative px-8 py-4 bg-indigo-600 rounded-2xl font-bold overflow-hidden transition-all hover:scale-105 hover:shadow-[0_0_30px_rgba(79,70,229,0.4)]"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-indigo-700 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <span className="relative flex items-center gap-2">
                  <Play className="w-5 h-5 fill-current" /> Browse Movies
                </span>
              </Link>
              
              {!isAuthenticated && (
                <Link
                  to="/register"
                  className="px-8 py-4 bg-slate-800/50 backdrop-blur-md border border-slate-700 rounded-2xl font-bold transition-all hover:bg-slate-700/50"
                >
                  Join the Club
                </Link>
              )}
            </div>
          </motion.div>
        </div>
        
        {/* Animated Background Elements */}
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute top-1/4 -left-24 w-64 h-64 bg-rose-600/10 rounded-full blur-[100px] animate-pulse delay-700"></div>
      </section>

      {/* AI Recommendations Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex items-end justify-between mb-12">
            <div>
              <div className="flex items-center gap-2 text-indigo-400 font-bold text-sm uppercase tracking-widest mb-3">
                <Sparkles className="w-4 h-4" /> AI Powered
              </div>
              <h2 className="text-4xl font-bold">Suggested For You</h2>
            </div>
            <Link to="/movies" className="text-slate-500 hover:text-indigo-400 transition-colors flex items-center gap-1 font-medium">
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {(shows.length > 0 ? shows : movies).slice(0, 4).map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <MovieCard 
                  movie={shows.length > 0 ? null : item} 
                  show={shows.length > 0 ? item : null} 
                  variant="premium" 
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section with Glassmorphism */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {[
              { label: 'Movies', value: '500+', icon: Film },
              { label: 'Theaters', value: '45', icon: Zap },
              { label: 'Happy Users', value: '12k', icon: Users },
              { label: 'Rating', value: '4.9', icon: Star },
            ].map((stat, i) => (
              <div key={i} className="p-8 rounded-3xl bg-slate-900/40 border border-slate-800/50 backdrop-blur-sm text-center">
                <stat.icon className="w-6 h-6 mx-auto mb-4 text-indigo-500" />
                <div className="text-3xl font-black mb-1">{stat.value}</div>
                <div className="text-slate-500 text-sm font-bold uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Section */}
      <section className="py-24 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-12">
            <div className="p-3 rounded-2xl bg-indigo-500/10 text-indigo-500">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h2 className="text-4xl font-bold">Trending Now</h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {(shows.length > 4 ? shows : movies).slice(4, 8).map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <MovieCard 
                  movie={shows.length > 4 ? null : item} 
                  show={shows.length > 4 ? item : null} 
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <div className="p-16 rounded-[40px] bg-gradient-to-br from-indigo-600 to-indigo-900 relative overflow-hidden shadow-2xl shadow-indigo-500/20">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
            <div className="relative z-10">
              <h2 className="text-4xl md:text-6xl font-black mb-8">Ready to Start Your Journey?</h2>
              <p className="text-xl text-indigo-100 mb-12 max-w-2xl mx-auto">Join the premium community and get early access to blockbuster premieres.</p>
              <Link
                to={isAuthenticated ? "/movies" : "/register"}
                className="inline-block px-12 py-5 bg-white text-indigo-600 rounded-2xl font-black text-lg hover:scale-110 transition-transform shadow-xl shadow-black/20"
              >
                {isAuthenticated ? 'Book Now' : 'Get Started'}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
