import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Star, Phone, ChevronRight, Zap } from 'lucide-react';

const TheaterCard = ({ theater }) => {
  const { id, name, location, city } = theater;

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="group relative glass-card rounded-[2.5rem] p-8 border border-slate-800/50 hover:border-indigo-500/30 transition-all duration-500 overflow-hidden"
    >
      <div className="relative z-10">
        <div className="flex justify-between items-start mb-6">
           <div className="p-3 rounded-2xl bg-indigo-500/10 text-indigo-500 border border-indigo-500/20">
              <Zap className="w-5 h-5" />
           </div>
           {theater.rating && (
             <div className="flex items-center gap-1 text-amber-500 font-black text-xs">
                <Star className="w-3 h-3 fill-current" /> {theater.rating}
             </div>
           )}
        </div>

        <h2 className="text-2xl font-black text-white mb-2 uppercase tracking-tighter group-hover:text-indigo-400 transition-colors">{name}</h2>
        
        <div className="flex items-center text-slate-500 text-xs font-bold uppercase tracking-widest mb-8">
          <MapPin className="h-3 w-3 mr-2 text-indigo-500" />
          <span>{location || city?.name || 'Grand Venue'}</span>
        </div>

        <div className="space-y-4">
           {theater.phone && (
             <div className="flex items-center gap-3 text-slate-400 text-[10px] font-black uppercase tracking-widest">
               <Phone className="h-3 w-3 text-indigo-500" />
               <span>{theater.phone}</span>
             </div>
           )}
           
           <Link
             to={`/theaters/${id}`}
             className="w-full flex items-center justify-center gap-2 py-4 bg-slate-900 hover:bg-indigo-600 text-slate-400 hover:text-white rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all border border-slate-800"
           >
             Explore Venue <ChevronRight className="w-3 h-3" />
           </Link>
        </div>
      </div>
      
      {/* Decorative Gradient */}
      <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-indigo-500/5 rounded-full blur-3xl group-hover:bg-indigo-500/10 transition-all"></div>
    </motion.div>
  );
};

export default TheaterCard;