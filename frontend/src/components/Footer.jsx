import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Film, 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Twitter, 
  Instagram, 
  Youtube,
  Zap,
  ShieldCheck,
  Globe
} from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    experience: [
      { name: 'IMAX Experience', href: '#' },
      { name: 'VIP Cinema', href: '#' },
      { name: '4DX Theaters', href: '#' },
      { name: 'Private Screenings', href: '#' },
    ],
    company: [
      { name: 'Our Story', href: '#' },
      { name: 'Press & Media', href: '#' },
      { name: 'Investor Relations', href: '#' },
      { name: 'Careers', href: '#' },
    ],
    support: [
      { name: 'Help Center', href: '#' },
      { name: 'Terms of Service', href: '#' },
      { name: 'Privacy Policy', href: '#' },
      { name: 'Refund Policy', href: '#' },
    ],
  };

  const socialLinks = [
    { icon: Facebook, color: 'hover:text-blue-500' },
    { icon: Twitter, color: 'hover:text-sky-400' },
    { icon: Instagram, color: 'hover:text-rose-500' },
    { icon: Youtube, color: 'hover:text-red-600' },
  ];

  return (
    <footer className="bg-slate-950 border-t border-slate-900 pt-20 pb-10 overflow-hidden relative">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-indigo-600 rounded-xl shadow-lg shadow-indigo-500/20">
                <Film className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-black tracking-tighter text-white">
                CINEMA<span className="text-indigo-500">PRO</span>
              </span>
            </Link>
            <p className="text-slate-500 text-sm leading-relaxed mb-8 max-w-xs">
              Elevating the cinematic journey since 2024. We bring you the world's most immersive movie booking platform with premium features and seamless experiences.
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className={`p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 transition-all ${social.color} hover:scale-110`}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title} className="lg:col-span-1">
              <h3 className="text-white font-bold uppercase text-[10px] tracking-[0.2em] mb-6">{title}</h3>
              <ul className="space-y-4">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link 
                      to={link.href} 
                      className="text-slate-500 hover:text-indigo-400 text-sm transition-colors font-medium"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter / Contact */}
          <div className="lg:col-span-1">
             <h3 className="text-white font-bold uppercase text-[10px] tracking-[0.2em] mb-6">Connect</h3>
             <div className="space-y-4">
                <div className="flex items-center gap-3 text-slate-500 text-sm">
                  <Mail className="w-4 h-4 text-indigo-500" />
                  <span>hello@cinemapro.com</span>
                </div>
                <div className="flex items-center gap-3 text-slate-500 text-sm">
                  <Phone className="w-4 h-4 text-indigo-500" />
                  <span>+1 (800) CINEMA</span>
                </div>
                <div className="flex items-center gap-3 text-slate-500 text-sm">
                  <Globe className="w-4 h-4 text-indigo-500" />
                  <span>Global Office</span>
                </div>
             </div>
          </div>
        </div>

        {/* Features Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 py-10 border-y border-slate-900">
           <div className="flex items-center gap-4">
              <div className="p-3 bg-indigo-500/10 rounded-2xl text-indigo-500">
                <Zap className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-white font-bold text-sm">Instant Booking</h4>
                <p className="text-slate-500 text-xs">E-tickets delivered in seconds</p>
              </div>
           </div>
           <div className="flex items-center gap-4">
              <div className="p-3 bg-emerald-500/10 rounded-2xl text-emerald-500">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-white font-bold text-sm">Secure Checkout</h4>
                <p className="text-slate-500 text-xs">End-to-end encrypted payments</p>
              </div>
           </div>
           <div className="flex items-center gap-4">
              <div className="p-3 bg-amber-500/10 rounded-2xl text-amber-500">
                <Globe className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-white font-bold text-sm">45+ Locations</h4>
                <p className="text-slate-500 text-xs">Worldwide premium theaters</p>
              </div>
           </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-slate-600 text-xs font-medium">
            © {currentYear} CINEMAPRO Entertainment Group. All rights reserved.
          </p>
          <div className="flex items-center gap-8 text-slate-600 text-[10px] font-black uppercase tracking-widest">
            <Link to="#" className="hover:text-white transition-colors">Privacy</Link>
            <Link to="#" className="hover:text-white transition-colors">Terms</Link>
            <Link to="#" className="hover:text-white transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
      
      {/* Footer Glow */}
      <div className="absolute -bottom-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none"></div>
    </footer>
  );
};

export default Footer;
