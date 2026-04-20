import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../contexts/AuthContext';
import { 
  Film, 
  User, 
  Settings, 
  LogOut, 
  Menu, 
  X,
  Home,
  Ticket,
  Search,
  Sparkles,
  MapPin
} from 'lucide-react';

const Header = () => {
  const { user, isAuthenticated, logout, isAdmin, isOwner, isUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
    setIsMobileMenuOpen(false);
  };
  const isActivePath = (path) => location.pathname === path;

  const navLinks = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/movies', label: 'Movies', icon: Film },
    { path: '/theaters', label: 'Theaters', icon: MapPin },
  ];

  const userMenuItems = [
    { path: '/profile', label: 'My Profile', icon: User },
    { path: '/admin/dashboard', label: 'Admin Panel', icon: Settings, show: isAdmin },
    { path: '/owner/dashboard', label: 'Owner Panel', icon: Settings, show: isOwner },
  ].filter(item => item.show !== false);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'py-3 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800/50 shadow-2xl' 
          : 'py-6 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="group flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 bg-indigo-500 blur-lg opacity-0 group-hover:opacity-40 transition-opacity"></div>
              <div className="relative p-2 bg-indigo-600 rounded-2xl shadow-lg shadow-indigo-500/20 group-hover:scale-110 transition-transform">
                <Film className="h-6 w-6 text-white" />
              </div>
            </div>
            <span className="text-2xl font-black tracking-tighter text-white">
              CINEMA<span className="text-indigo-500">PRO</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative px-5 py-2 rounded-xl text-sm font-bold transition-all ${
                  isActivePath(link.path)
                    ? 'text-white'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {isActivePath(link.path) && (
                  <motion.div 
                    layoutId="nav-glow"
                    className="absolute inset-0 bg-indigo-500/10 border border-indigo-500/20 rounded-xl"
                  />
                )}
                <span className="relative flex items-center gap-2">
                  {link.label}
                </span>
              </Link>
            ))}
          </nav>

          {/* Right Side Actions */}
          <div className="hidden md:flex items-center gap-6">
            <button className="text-slate-400 hover:text-white transition-colors">
              <Search className="w-5 h-5" />
            </button>

            {isAuthenticated ? (
              <div className="flex items-center gap-4 border-l border-slate-800 pl-6">
                <div className="relative group">
                  <button className="flex items-center gap-3 p-1 rounded-2xl hover:bg-white/5 transition-all">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-rose-500 flex items-center justify-center font-black text-white shadow-lg">
                      {user?.name?.[0]}
                    </div>
                    <div className="text-left hidden lg:block">
                      <p className="text-xs font-bold text-white leading-none mb-1">{user?.name}</p>
                      <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest flex items-center gap-1">
                        <Sparkles className="w-2 h-2 text-indigo-400" /> Premium
                      </p>
                    </div>
                  </button>
                  
                  {/* Premium Dropdown */}
                  <div className="absolute right-0 mt-2 w-56 bg-slate-900/95 backdrop-blur-2xl border border-slate-800 rounded-[2rem] shadow-2xl p-2 opacity-0 translate-y-4 invisible group-hover:opacity-100 group-hover:translate-y-0 group-hover:visible transition-all duration-300">
                    {userMenuItems.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-slate-400 hover:text-white hover:bg-indigo-500/10 rounded-2xl transition-all"
                      >
                        <item.icon className="h-4 w-4" />
                        <span>{item.label}</span>
                      </Link>
                    ))}
                    <div className="my-2 border-t border-slate-800"></div>
                    <button
                      onClick={handleLogout}
                      className="flex items-center gap-3 px-4 py-3 text-sm font-bold text-rose-400 hover:bg-rose-500/10 rounded-2xl transition-all w-full text-left"
                    >
                      <LogOut className="h-4 w-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <Link to="/login" className="text-sm font-bold text-slate-400 hover:text-white transition-colors">
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="px-6 py-2.5 bg-white text-slate-950 rounded-xl text-sm font-black hover:scale-105 transition-transform"
                >
                  Join Now
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-3 rounded-2xl bg-white/5 text-slate-400"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-slate-950 border-b border-slate-800 overflow-hidden"
          >
            <div className="px-4 pt-4 pb-8 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="flex items-center gap-4 p-4 rounded-2xl font-bold text-slate-400 hover:bg-white/5 hover:text-white transition-all"
                >
                  <link.icon className="w-5 h-5" />
                  {link.label}
                </Link>
              ))}
              
              {isAuthenticated ? (
                <>
                  <div className="my-4 border-t border-slate-800"></div>
                  {userMenuItems.map((item) => (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="flex items-center gap-4 p-4 rounded-2xl font-bold text-slate-400 hover:bg-white/5 hover:text-white"
                    >
                      <item.icon className="w-5 h-5" />
                      {item.label}
                    </Link>
                  ))}
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-4 p-4 rounded-2xl font-bold text-rose-400 hover:bg-rose-500/10 w-full text-left"
                  >
                    <LogOut className="w-5 h-5" />
                    Sign Out
                  </button>
                </>
              ) : (
                <div className="pt-4 grid grid-cols-2 gap-4">
                  <Link to="/login" className="p-4 rounded-2xl text-center font-bold text-slate-400 bg-white/5">Sign In</Link>
                  <Link to="/register" className="p-4 rounded-2xl text-center font-bold text-slate-950 bg-white">Join</Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
