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
  Clock,
  CreditCard
} from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { name: 'About Us', href: '/about' },
      { name: 'Careers', href: '/careers' },
      { name: 'Press', href: '/press' },
      { name: 'Contact', href: '/contact' },
    ],
    support: [
      { name: 'Help Center', href: '/help' },
      { name: 'FAQs', href: '/faqs' },
      { name: 'Terms of Service', href: '/terms' },
      { name: 'Privacy Policy', href: '/privacy' },
    ],
    services: [
      { name: 'Movie Tickets', href: '/movies' },
      { name: 'Gift Cards', href: '/gift-cards' },
      { name: 'Corporate Bookings', href: '/corporate' },
      { name: 'Advertising', href: '/advertising' },
    ],
  };

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Youtube, href: '#', label: 'YouTube' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="py-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Company Info */}
            <motion.div variants={itemVariants} className="lg:col-span-2">
              <div className="flex items-center space-x-2 mb-4">
                <Film className="h-8 w-8 text-primary-400" />
                <span className="text-xl font-bold">MovieBooking</span>
              </div>
              <p className="text-gray-300 mb-4 text-sm leading-relaxed">
                Your premium movie booking experience. Book tickets for the latest movies 
                at your favorite theaters with just a few clicks.
              </p>
              <div className="space-y-2">
                <div className="flex items-center space-x-2 text-gray-300 text-sm">
                  <Mail className="h-4 w-4 text-primary-400" />
                  <span>support@moviebooking.com</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-300 text-sm">
                  <Phone className="h-4 w-4 text-primary-400" />
                  <span>1-800-MOVIES</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-300 text-sm">
                  <MapPin className="h-4 w-4 text-primary-400" />
                  <span>123 Cinema Street, Hollywood, CA</span>
                </div>
              </div>
            </motion.div>

            {/* Quick Links */}
            {Object.entries(footerLinks).map(([category, links]) => (
              <motion.div key={category} variants={itemVariants}>
                <h3 className="text-lg font-semibold mb-4 capitalize text-primary-400">
                  {category}
                </h3>
                <ul className="space-y-2">
                  {links.map((link) => (
                    <li key={link.name}>
                      <Link
                        to={link.href}
                        className="text-gray-300 hover:text-primary-400 transition-colors text-sm"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Features Bar */}
          <motion.div
            variants={itemVariants}
            className="border-t border-gray-800 mt-8 pt-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div className="flex flex-col items-center space-y-2">
                <Clock className="h-8 w-8 text-primary-400" />
                <h4 className="font-semibold">24/7 Support</h4>
                <p className="text-gray-300 text-sm">
                  Round-the-clock customer service
                </p>
              </div>
              <div className="flex flex-col items-center space-y-2">
                <CreditCard className="h-8 w-8 text-primary-400" />
                <h4 className="font-semibold">Secure Payment</h4>
                <p className="text-gray-300 text-sm">
                  100% secure payment gateway
                </p>
              </div>
              <div className="flex flex-col items-center space-y-2">
                <Film className="h-8 w-8 text-primary-400" />
                <h4 className="font-semibold">Latest Movies</h4>
                <p className="text-gray-300 text-sm">
                  Access to newest releases
                </p>
              </div>
            </div>
          </motion.div>

          {/* Social Links & Newsletter */}
          <motion.div
            variants={itemVariants}
            className="border-t border-gray-800 mt-8 pt-8"
          >
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              {/* Social Links */}
              <div className="flex items-center space-x-4">
                <span className="text-gray-300 text-sm">Follow us:</span>
                <div className="flex space-x-3">
                  {socialLinks.map((social) => (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-2 bg-gray-800 rounded-full text-gray-300 hover:text-primary-400 hover:bg-gray-700 transition-colors"
                      aria-label={social.label}
                    >
                      <social.icon className="h-4 w-4" />
                    </motion.a>
                  ))}
                </div>
              </div>

              {/* App Download */}
              <div className="flex items-center space-x-4">
                <span className="text-gray-300 text-sm">Get our app:</span>
                <div className="flex space-x-2">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 bg-gray-800 rounded-lg text-sm hover:bg-gray-700 transition-colors"
                  >
                    App Store
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 bg-gray-800 rounded-lg text-sm hover:bg-gray-700 transition-colors"
                  >
                    Google Play
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-300 text-sm">
              © {currentYear} MovieBooking. All rights reserved.
            </div>
            <div className="flex items-center space-x-4 text-gray-300 text-sm">
              <Link to="/terms" className="hover:text-primary-400 transition-colors">
                Terms
              </Link>
              <span>•</span>
              <Link to="/privacy" className="hover:text-primary-400 transition-colors">
                Privacy
              </Link>
              <span>•</span>
              <Link to="/cookies" className="hover:text-primary-400 transition-colors">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
