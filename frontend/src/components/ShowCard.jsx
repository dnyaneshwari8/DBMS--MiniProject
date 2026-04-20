import React from 'react';
import { motion } from 'framer-motion';
import { 
  Clock, 
  Users, 
  DollarSign, 
  Calendar,
  Film,
  ChevronRight,
  Ticket
} from 'lucide-react';

const ShowCard = ({ show, movie, theater, screen, onBookNow }) => {
  const {
    id,
    startTime,
    endTime,
    price,
    availableSeats
  } = show;

  const formatTime = (timeString) => {
    return new Date(timeString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatDate = (timeString) => {
    return new Date(timeString).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  const getSeatAvailabilityColor = (available, total) => {
    const percentage = (available / total) * 100;
    if (percentage > 50) return 'text-green-600 bg-green-50';
    if (percentage > 20) return 'text-yellow-600 bg-yellow-50';
    return 'text-red-600 bg-red-50';
  };

  const totalSeats = screen?.totalSeats || 120;
  const bookedSeats = totalSeats - availableSeats;
  const availabilityColor = getSeatAvailabilityColor(availableSeats, totalSeats);
  const isAlmostFull = (availableSeats / totalSeats) * 100 < 20;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden card-hover"
    >
      {/* Show Header */}
      <div className="relative h-24 bg-gradient-to-br from-primary-100 to-primary-200">
        <div className="absolute inset-0 flex items-center justify-center">
          <Film className="h-12 w-12 text-primary-300" />
        </div>
        
        {/* Show Type Badge */}
        <div className="absolute top-3 left-3 bg-white px-2 py-1 rounded-full shadow-md">
          <div className="flex items-center space-x-1">
            <Clock className="h-3 w-3 text-primary-600" />
            <span className="text-xs font-semibold text-primary-600">
              {formatTime(startTime)}
            </span>
          </div>
        </div>

        {/* Price Badge */}
        <div className="absolute top-3 right-3 bg-white px-2 py-1 rounded-full shadow-md">
          <div className="flex items-center space-x-1">
            <DollarSign className="h-3 w-3 text-green-600" />
            <span className="text-xs font-bold text-green-600">
              {formatPrice(price)}
            </span>
          </div>
        </div>
      </div>

      {/* Show Info */}
      <div className="p-4">
        {/* Movie Title */}
        <h3 className="text-lg font-bold text-gray-900 mb-1 line-clamp-1">
          {movie?.title || 'Movie Title'}
        </h3>

        {/* Theater & Screen */}
        <div className="text-sm text-gray-600 mb-3">
          <div className="flex items-center space-x-1 mb-1">
            <span className="font-medium">{theater?.name || 'Theater'}</span>
          </div>
          <div className="flex items-center space-x-1">
            <span className="text-xs">{screen?.name || `Screen ${screen?.id}`}</span>
            {screen?.screenType && (
              <span className="text-xs px-2 py-0.5 bg-gray-100 rounded-full">
                {screen.screenType}
              </span>
            )}
          </div>
        </div>

        {/* Date and Time */}
        <div className="flex items-center space-x-3 text-sm text-gray-600 mb-3">
          <div className="flex items-center space-x-1">
            <Calendar className="h-4 w-4 text-gray-400" />
            <span>{formatDate(startTime)}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Clock className="h-4 w-4 text-gray-400" />
            <span>{formatTime(startTime)} - {formatTime(endTime)}</span>
          </div>
        </div>

        {/* Seat Availability */}
        <div className={`p-3 rounded-lg ${availabilityColor} mb-4`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Users className="h-4 w-4" />
              <span className="text-sm font-medium">
                {availableSeats} seats available
              </span>
            </div>
            <div className="text-xs">
              {bookedSeats} booked
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="mt-2 bg-white bg-opacity-50 rounded-full h-2">
            <div
              className="bg-current h-2 rounded-full transition-all duration-300"
              style={{ width: `${((totalSeats - availableSeats) / totalSeats) * 100}%` }}
            />
          </div>
          
          {isAlmostFull && (
            <p className="text-xs mt-1 font-semibold">
              ⚠️ Almost full!
            </p>
          )}
        </div>

        {/* Movie Info */}
        {movie && (
          <div className="flex items-center space-x-3 text-xs text-gray-600 mb-4">
            {movie.genre && (
              <span className="px-2 py-1 bg-gray-100 rounded-full">
                {movie.genre}
              </span>
            )}
            {movie.duration && (
              <span>{movie.duration} min</span>
            )}
            {movie.language && (
              <span>{movie.language}</span>
            )}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex space-x-2">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onBookNow && onBookNow(show)}
            disabled={availableSeats === 0}
            className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center justify-center space-x-2 ${
              availableSeats === 0
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-primary-600 text-white hover:bg-primary-700'
            }`}
          >
            <Ticket className="h-4 w-4" />
            <span>{availableSeats === 0 ? 'Sold Out' : 'Book Now'}</span>
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
          >
            <ChevronRight className="h-4 w-4" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default ShowCard;
