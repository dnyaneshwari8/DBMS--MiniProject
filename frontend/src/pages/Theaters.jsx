import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { theatersAPI } from '../services/api';
import TheaterCard from '../components/TheaterCard';
import Loader from '../components/Loader';
import { MapPin, Search } from 'lucide-react';

const Theaters = () => {
  const [theaters, setTheaters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchTheaters();
  }, []);

  const fetchTheaters = async () => {
    try {
      const res = await theatersAPI.getAll();
      setTheaters(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredTheaters = theaters.filter(t => 
    t.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    (t.location && t.location.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  if (loading) return <Loader fullScreen />;

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 pt-32 pb-20 px-4 selection:bg-indigo-500/30">
      <div className="max-w-7xl mx-auto">
        
        {/* Header section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-black uppercase tracking-widest mb-4"
            >
              <MapPin className="w-3 h-3" /> Premium Venues
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-black text-white tracking-tighter uppercase leading-none"
            >
              OUR <span className="text-indigo-500">THEATERS</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-slate-400 mt-6 text-lg font-medium leading-relaxed"
            >
              Experience cinematic excellence in our handpicked premium locations. Every theater is equipped with state-of-the-art sound and vision.
            </motion.p>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input 
              type="text" 
              placeholder="Search by name or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-slate-900/50 border border-slate-800 rounded-2xl text-sm font-medium focus:outline-none focus:border-indigo-500/50 transition-all"
            />
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTheaters.length > 0 ? (
            filteredTheaters.map((t, index) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <TheaterCard theater={t} />
              </motion.div>
            ))
          ) : (
            <div className="col-span-full py-32 text-center glass-card rounded-[3rem] border border-slate-800/30">
               <MapPin className="w-12 h-12 text-slate-800 mx-auto mb-6" />
               <h3 className="text-xl font-bold text-slate-500">No venues found</h3>
               <p className="text-slate-600 mt-2 font-medium">Try searching for a different name or city.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Theaters;