import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Star, 
  Clock, 
  Calendar, 
  MapPin, 
  Heart,
  Play,
  ChevronRight,
  Film
} from 'lucide-react';

const MovieCard = ({ movie, shows = [], onQuickBook }) => {
  const {
    id,
    title,
    genre,
    duration,
    language,
    releaseDate,
    rating,
    poster,
    description
  } = movie;

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const getRatingColor = (rating) => {
    if (rating >= 8) return 'text-green-500';
    if (rating >= 6) return 'text-yellow-500';
    return 'text-red-500';
  };

  const upcomingShows = shows.slice(0, 3);
  const isReleased = new Date(releaseDate) <= new Date();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden card-hover group"
    >
      {/* Movie Poster */}
      <div className="relative aspect-[2/3] overflow-hidden bg-gray-100">
        {poster ? (
          <img
            src={poster}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-100 to-primary-200">
            <Film className="h-16 w-16 text-primary-400" />
          </div>
        )}
        
        {/* Overlay Actions */}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
          <div className="flex space-x-3">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="p-3 bg-white rounded-full text-primary-600 hover:bg-primary-50 transition-colors"
              aria-label="Add to favorites"
            >
              <Heart className="h-5 w-5" />
            </motion.button>
            <Link to={`/movies/${id}`}>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="p-3 bg-white rounded-full text-primary-600 hover:bg-primary-50 transition-colors"
                aria-label="View details"
              >
                <Play className="h-5 w-5" />
              </motion.button>
            </Link>
          </div>
        </div>

        {/* Release Badge */}
        {!isReleased && (
          <div className="absolute top-4 left-4 bg-yellow-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
            Coming Soon
          </div>
        )}

        {/* Rating Badge */}
        {rating && (
          <div className="absolute top-4 right-4 bg-black bg-opacity-70 text-white px-2 py-1 rounded-lg flex items-center space-x-1">
            <Star className="h-3 w-3 fill-current" />
            <span className="text-xs font-semibold">{rating}</span>
          </div>
        )}
      </div>

      {/* Movie Info */}
      <div className="p-4">
        {/* Title */}
        <h3 className="text-lg font-bold text-gray-900 mb-1 line-clamp-1 group-hover:text-primary-600 transition-colors">
          {title}
        </h3>

        {/* Meta Info */}
        <div className="flex items-center space-x-3 text-sm text-gray-600 mb-3">
          {genre && (
            <span className="px-2 py-1 bg-gray-100 rounded-full text-xs">
              {genre}
            </span>
          )}
          {duration && (
            <div className="flex items-center space-x-1">
              <Clock className="h-3 w-3" />
              <span>{formatDuration(duration)}</span>
            </div>
          )}
          {language && (
            <span className="text-xs">{language}</span>
          )}
        </div>

        {/* Release Date */}
        {releaseDate && (
          <div className="flex items-center space-x-1 text-sm text-gray-600 mb-3">
            <Calendar className="h-3 w-3" />
            <span>{formatDate(releaseDate)}</span>
          </div>
        )}

        {/* Quick Book Shows */}
        {upcomingShows.length > 0 && isReleased && (
          <div className="mb-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-gray-700">Today's Shows</span>
              <Link 
                to={`/movies/${id}`}
                className="text-xs text-primary-600 hover:text-primary-700 flex items-center space-x-1"
              >
                <span>View all</span>
                <ChevronRight className="h-3 w-3" />
              </Link>
            </div>
            <div className="flex flex-wrap gap-2">
              {upcomingShows.map((show) => (
                <motion.button
                  key={show.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onQuickBook && onQuickBook(show)}
                  className="px-3 py-1 bg-primary-50 text-primary-600 rounded-lg text-xs font-medium hover:bg-primary-100 transition-colors"
                >
                  {new Date(show.startTime).toLocaleTimeString('en-US', {
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </motion.button>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex space-x-2">
          
          {isReleased && upcomingShows.length > 0 && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onQuickBook && onQuickBook(upcomingShows[0])}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors"
            >
              Quick Book
            </motion.button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default MovieCard;
