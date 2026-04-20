import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Star, 
  Clock, 
  MapPin, 
  Play,
  Info,
  Calendar
} from 'lucide-react';

const MovieCard = ({ movie, show, variant = 'default' }) => {
  // If 'show' is provided, extract data from show.movie, else use 'movie'
  const data = show ? show.movie : movie;
  const showId = show ? show.id : null;
  
  if (!data) return null;

  const {
    id: movieId,
    title,
    genre,
    duration,
    rating,
    poster,
  } = data;

  const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const formatTime = (dateString) => {
    return new Date(dateString).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <motion.div
      whileHover={{ y: -10 }}
      className={`group relative overflow-hidden rounded-[2rem] bg-slate-900 border border-slate-800 shadow-xl transition-all duration-500 hover:shadow-indigo-500/10 aspect-[2/3]`}
    >
      {/* Poster */}
      <div className="absolute inset-0 z-0">
        <img
          src={poster || 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80'}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity"></div>
      </div>

      {/* Content Overlay */}
      <div className="absolute inset-0 z-10 flex flex-col justify-end p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
        <div className="mb-2 flex items-center justify-between">
          <span className="px-3 py-1 rounded-full bg-indigo-500/20 backdrop-blur-md border border-indigo-500/30 text-indigo-400 text-[10px] font-bold uppercase tracking-wider">
            {genre || 'Blockbuster'}
          </span>
          {show && (
             <div className="flex items-center gap-1 text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded-lg border border-rose-500/20 text-[9px] font-black uppercase">
                <Clock className="w-2 h-2" /> {formatTime(show.showTime)}
             </div>
          )}
        </div>

        <h3 className="text-xl font-black text-white mb-2 leading-tight group-hover:text-indigo-400 transition-colors line-clamp-2">
          {title}
        </h3>

        <div className="flex items-center gap-4 text-slate-400 text-[10px] mb-6 opacity-0 group-hover:opacity-100 transition-opacity delay-100 font-bold uppercase tracking-widest">
          <div className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <span>{formatDuration(duration || 120)}</span>
          </div>
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 text-amber-500" />
            <span>{rating || '8.5'}</span>
          </div>
        </div>

        {show && (
           <div className="mb-6 opacity-0 group-hover:opacity-100 transition-opacity delay-150">
              <div className="flex items-center gap-2 text-slate-500 text-[9px] font-bold uppercase tracking-widest">
                 <MapPin className="w-3 h-3 text-indigo-500" />
                 <span className="truncate">{show.screen?.theater?.theaterName}</span>
              </div>
           </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0 delay-200">
          <Link 
            to={showId ? `/shows/${showId}` : `/movies/${movieId}`} 
            className="flex-1 flex items-center justify-center gap-2 py-4 bg-white hover:bg-indigo-600 text-slate-950 hover:text-white rounded-2xl text-[10px] font-black transition-all uppercase tracking-widest shadow-xl"
          >
            <Info className="w-4 h-4" /> VIEW DETAILS
          </Link>
        </div>
      </div>

      {/* Gloss Effect */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
    </motion.div>
  );
};

export default MovieCard;
