import React from 'react';
import { motion } from 'framer-motion';
import { 
  Monitor, 
  Users, 
  Maximize2, 
  Settings,
  Play,
  Calendar
} from 'lucide-react';

const ScreenCard = ({ screen, shows = [], onSelectShow }) => {
  const {
    id,
    name,
    totalSeats,
    screenType,
    features = []
  } = screen;

  const todayShows = shows.filter(show => {
    const showDate = new Date(show.startTime).toDateString();
    const today = new Date().toDateString();
    return showDate === today;
  });

  const getScreenTypeColor = (type) => {
    switch (type?.toLowerCase()) {
      case 'imax':
        return 'bg-purple-100 text-purple-700 border-purple-200';
      case '3d':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      case '4dx':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'premium':
        return 'bg-yellow-100 text-yellow-700 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  const formatTime = (timeString) => {
    return new Date(timeString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden card-hover"
    >
      {/* Screen Header */}
      <div className="relative h-32 bg-gradient-to-br from-gray-100 to-gray-200">
        <div className="absolute inset-0 flex items-center justify-center">
          <Monitor className="h-16 w-16 text-gray-400" />
        </div>
        
        {/* Screen Type Badge */}
        {screenType && (
          <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold border ${getScreenTypeColor(screenType)}`}>
            {screenType.toUpperCase()}
          </div>
        )}

        {/* Screen Features */}
        {features.length > 0 && (
          <div className="absolute top-4 right-4 flex space-x-1">
            {features.slice(0, 2).map((feature, index) => (
              <div
                key={index}
                className="w-2 h-2 bg-green-500 rounded-full"
                title={feature}
              />
            ))}
          </div>
        )}
      </div>

      {/* Screen Info */}
      <div className="p-4">
        {/* Screen Name */}
        <h3 className="text-lg font-bold text-gray-900 mb-2">
          {name || `Screen ${id}`}
        </h3>

        {/* Screen Stats */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="text-center p-2 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-center text-primary-600 mb-1">
              <Users className="h-4 w-4" />
              <span className="ml-1 text-sm font-bold">{totalSeats || 120}</span>
            </div>
            <span className="text-xs text-gray-600">Seats</span>
          </div>
          <div className="text-center p-2 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-center text-primary-600 mb-1">
              <Maximize2 className="h-4 w-4" />
              <span className="ml-1 text-sm font-bold">{screenType || 'Standard'}</span>
            </div>
            <span className="text-xs text-gray-600">Type</span>
          </div>
          <div className="text-center p-2 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-center text-primary-600 mb-1">
              <Calendar className="h-4 w-4" />
              <span className="ml-1 text-sm font-bold">{todayShows.length}</span>
            </div>
            <span className="text-xs text-gray-600">Shows Today</span>
          </div>
        </div>

        {/* Features */}
        {features.length > 0 && (
          <div className="mb-4">
            <h4 className="text-xs font-semibold text-gray-700 mb-2">Features</h4>
            <div className="flex flex-wrap gap-1">
              {features.map((feature, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-blue-50 text-blue-600 rounded text-xs"
                >
                  {feature}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Today's Shows */}
        {todayShows.length > 0 && (
          <div className="mb-4">
            <h4 className="text-xs font-semibold text-gray-700 mb-2">Today's Shows</h4>
            <div className="grid grid-cols-3 gap-2">
              {todayShows.slice(0, 6).map((show) => (
                <motion.button
                  key={show.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onSelectShow && onSelectShow(show)}
                  className="px-2 py-1 bg-primary-50 text-primary-600 rounded text-xs font-medium hover:bg-primary-100 transition-colors text-center"
                >
                  {formatTime(show.startTime)}
                </motion.button>
              ))}
            </div>
            {todayShows.length > 6 && (
              <p className="text-xs text-gray-500 mt-2 text-center">
                +{todayShows.length - 6} more shows
              </p>
            )}
          </div>
        )}

        {/* Settings Button */}
        <div className="flex space-x-2">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex-1 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors flex items-center justify-center space-x-2"
          >
            <Settings className="h-4 w-4" />
            <span>Manage Screen</span>
          </motion.button>
          {todayShows.length > 0 && (
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors flex items-center space-x-2"
            >
              <Play className="h-4 w-4" />
              <span>View Shows</span>
            </motion.button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ScreenCard;
