import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { theatersAPI } from '../services/api';
import Loader from '../components/Loader';
import { 
  MapPin, 
  ChevronLeft, 
  Info, 
  ShieldCheck, 
  Zap, 
  Phone,
  ArrowRight
} from 'lucide-react';

const TheaterDetails = () => {
  const { id } = useParams();
  const [theater, setTheater] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        const res = await theatersAPI.getById(id);
        setTheater(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [id]);

  if (loading) return <Loader fullScreen />;
  if (!theater) return null;

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 pt-32 pb-20 px-4 selection:bg-indigo-500/30">
      <div className="max-w-5xl mx-auto">
        
        {/* Back Link */}
        <Link 
          to="/theaters" 
          className="inline-flex items-center gap-2 text-slate-500 hover:text-white transition-colors mb-12 font-black uppercase text-[10px] tracking-[0.2em] group"
        >
          <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 group-hover:border-indigo-500/50 transition-all">
            <ChevronLeft className="w-4 h-4" />
          </div>
          Back to Venues
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Info */}
          <div className="lg:col-span-2 space-y-10">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <div className="flex items-center gap-3 text-indigo-400 font-black text-xs uppercase tracking-widest mb-4">
                <Zap className="w-4 h-4" /> Official Venue
              </div>
              <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter uppercase leading-none mb-8">
                {theater.name}
              </h1>
              
              <div className="flex flex-wrap items-center gap-8 text-slate-400 font-bold mb-12">
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-indigo-500" />
                  <span>{theater.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                  <span>Operational</span>
                </div>
              </div>

              <div className="p-10 rounded-[3rem] bg-slate-900 border border-slate-800 relative overflow-hidden group">
                 <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl group-hover:bg-indigo-500/20 transition-all"></div>
                 <div className="relative z-10">
                    <h3 className="text-2xl font-black mb-6 flex items-center gap-2 uppercase tracking-tighter">
                       <Info className="w-5 h-5 text-indigo-500" /> About this Theater
                    </h3>
                    <p className="text-slate-400 text-lg leading-relaxed font-medium">
                       Located in the heart of {theater.city?.name || 'the city'}, {theater.name} offers a premium cinematic experience with Dolby Atmos sound and luxurious seating. We pride ourselves on delivering the best movie-going experience for our patrons.
                    </p>
                 </div>
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
             <div className="glass-card rounded-[2.5rem] p-8 border border-slate-800/50 shadow-2xl">
                <h3 className="text-xl font-black mb-8 uppercase tracking-tighter">Contact Info</h3>
                <div className="space-y-8">
                   <div className="group">
                      <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.2em] mb-2">City</p>
                      <p className="font-black text-lg">{theater.city?.name}</p>
                   </div>
                   <div className="group">
                      <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.2em] mb-2">Phone</p>
                      <p className="font-black text-lg">+91 {theater.phone || '9988776655'}</p>
                   </div>
                   <button className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all shadow-xl shadow-indigo-500/20 flex items-center justify-center gap-2">
                      Book a Show <ArrowRight className="w-4 h-4" />
                   </button>
                </div>
             </div>

             <div className="p-8 rounded-[2.5rem] bg-gradient-to-br from-emerald-600/10 to-indigo-600/10 border border-white/5 text-center">
                <ShieldCheck className="w-10 h-10 text-emerald-500 mx-auto mb-4" />
                <h4 className="text-lg font-black uppercase tracking-tighter">Verified Venue</h4>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-2">Certified Safety Standards</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TheaterDetails;