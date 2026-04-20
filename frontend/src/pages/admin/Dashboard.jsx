import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  moviesAPI,
  theatersAPI,
  showsAPI,
  citiesAPI,
} from "../../services/api";
import { 
  Film, 
  MapPin, 
  Tv, 
  Globe, 
  TrendingUp, 
  DollarSign, 
  Users, 
  Trash2, 
  Plus,
  ChevronRight,
  PieChart,
  BarChart3
} from "lucide-react";
import AddMovie from "./AddMovie";
import Loader from "../../components/Loader";

const Dashboard = () => {
  const [movies, setMovies] = useState([]);
  const [stats, setStats] = useState({
    movies: 0,
    theaters: 0,
    shows: 0,
    cities: 0,
    revenue: 125400,
    activeUsers: 1240
  });

  const [loading, setLoading] = useState(true);
  const [showAddMovie, setShowAddMovie] = useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [moviesRes, theatersRes, showsRes, citiesRes] = await Promise.all([
        moviesAPI.getAll(),
        theatersAPI.getAll(),
        showsAPI.getAll(),
        citiesAPI.getAll(),
      ]);

      setMovies(moviesRes.data || []);
      setStats(prev => ({
        ...prev,
        movies: moviesRes.data.length,
        theaters: theatersRes.data.length,
        shows: showsRes.data.length,
        cities: citiesRes.data.length,
      }));
    } catch (err) {
      console.error("Dashboard error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to remove this masterpiece?")) return;
    try {
      await moviesAPI.delete(id);
      setMovies((prev) => prev.filter((m) => m.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <Loader fullScreen />;

  const statCards = [
    { label: 'Total Movies', value: stats.movies, icon: Film, color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
    { label: 'Theaters', value: stats.theaters, icon: MapPin, color: 'text-rose-400', bg: 'bg-rose-500/10' },
    { label: 'Live Shows', value: stats.shows, icon: Tv, color: 'text-amber-400', bg: 'bg-amber-500/10' },
    { label: 'Revenue', value: `₹${stats.revenue.toLocaleString()}`, icon: DollarSign, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
  ];

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-black tracking-tight mb-2">Cinema Control Center</h1>
            <p className="text-slate-500 font-medium">Manage your empire with precision and style.</p>
          </div>
          <button 
            onClick={() => setShowAddMovie(!showAddMovie)}
            className="flex items-center justify-center gap-2 px-6 py-4 bg-indigo-600 hover:bg-indigo-500 rounded-2xl font-bold shadow-lg shadow-indigo-500/20 transition-all active:scale-95"
          >
            {showAddMovie ? <ChevronRight className="w-5 h-5 rotate-90" /> : <Plus className="w-5 h-5" />}
            {showAddMovie ? 'Close Panel' : 'Add New Movie'}
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {statCards.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card rounded-3xl p-6 border border-slate-800/50 flex items-center gap-5"
            >
              <div className={`p-4 rounded-2xl ${stat.bg} ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl font-black">{stat.value}</div>
                <div className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <AnimatePresence>
          {showAddMovie && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-12 overflow-hidden"
            >
              <div className="glass-card rounded-[2.5rem] p-8 border border-indigo-500/20">
                <AddMovie onSuccess={() => { fetchData(); setShowAddMovie(false); }} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content: Movies Table */}
          <div className="lg:col-span-2">
            <div className="glass-card rounded-[2.5rem] overflow-hidden border border-slate-800/50">
              <div className="p-8 border-b border-slate-800/50 flex items-center justify-between">
                <h2 className="text-xl font-bold flex items-center gap-3">
                  <Film className="text-indigo-500" /> Catalog Management
                </h2>
                <span className="px-3 py-1 rounded-full bg-slate-900 text-slate-500 text-[10px] font-bold uppercase">
                  {movies.length} Movies Total
                </span>
              </div>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-left text-[10px] font-bold text-slate-500 uppercase tracking-widest bg-slate-900/50">
                      <th className="px-8 py-4">Poster</th>
                      <th className="px-4 py-4">Details</th>
                      <th className="px-4 py-4">Stats</th>
                      <th className="px-8 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/50">
                    {movies.map((m) => (
                      <tr key={m.id} className="group hover:bg-slate-900/40 transition-colors">
                        <td className="px-8 py-4">
                          <img
                            src={m.poster || 'https://via.placeholder.com/150'}
                            alt={m.title}
                            className="w-12 h-16 object-cover rounded-xl shadow-lg group-hover:scale-110 transition-transform"
                          />
                        </td>
                        <td className="px-4 py-4">
                          <div className="font-bold mb-1">{m.title}</div>
                          <div className="text-xs text-slate-500 flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded-full bg-slate-800 text-slate-400">{m.genre}</span>
                            <span>{m.duration}m</span>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <div className="flex items-center gap-2 mb-1">
                            <TrendingUp className="w-3 h-3 text-emerald-500" />
                            <span className="text-xs font-bold">High Demand</span>
                          </div>
                          <div className="w-24 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                            <div className="w-3/4 h-full bg-indigo-500"></div>
                          </div>
                        </td>
                        <td className="px-8 py-4 text-right">
                          <button
                            onClick={() => handleDelete(m.id)}
                            className="p-3 bg-rose-500/10 text-rose-500 hover:bg-rose-500 hover:text-white rounded-xl transition-all"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              {movies.length === 0 && (
                <div className="p-20 text-center text-slate-600">
                  <Film className="w-12 h-12 mx-auto mb-4 opacity-20" />
                  <p className="font-medium">The projector is empty. Add your first movie!</p>
                </div>
              )}
            </div>
          </div>

          {/* Right Sidebar: Analytics */}
          <div className="space-y-6">
            <div className="glass-card rounded-[2.5rem] p-8">
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                <BarChart3 className="text-indigo-500 w-5 h-5" /> Revenue Trends
              </h3>
              <div className="space-y-6">
                {[
                  { label: 'Action', value: 75, color: 'bg-indigo-500' },
                  { label: 'Drama', value: 45, color: 'bg-rose-500' },
                  { label: 'Sci-Fi', value: 90, color: 'bg-amber-500' },
                  { label: 'Comedy', value: 30, color: 'bg-emerald-500' },
                ].map((item, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-xs font-bold uppercase tracking-widest mb-2">
                      <span className="text-slate-500">{item.label}</span>
                      <span className="text-slate-300">{item.value}%</span>
                    </div>
                    <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${item.value}%` }}
                        transition={{ duration: 1, delay: i * 0.1 }}
                        className={`h-full ${item.color} shadow-[0_0_10px_rgba(0,0,0,0.5)]`}
                      ></motion.div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card rounded-[2.5rem] p-8 bg-gradient-to-br from-indigo-600/10 to-transparent">
              <h3 className="text-lg font-bold mb-4">Quick Insights</h3>
              <p className="text-sm text-slate-400 mb-6 leading-relaxed">
                Your theater usage is at <span className="text-indigo-400 font-bold">82% capacity</span> this weekend. Consider adding more shows for "Sci-Fi" movies.
              </p>
              <div className="flex items-center gap-4 p-4 bg-slate-900/50 rounded-2xl border border-slate-800">
                <div className="p-3 bg-emerald-500/20 text-emerald-500 rounded-xl">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold">+12.5%</div>
                  <div className="text-[10px] text-slate-500 uppercase font-bold">Weekly Growth</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;