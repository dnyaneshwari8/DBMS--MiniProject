import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { moviesAPI, showsAPI, theatersAPI } from '../../services/api';
import { useBooking } from '../../contexts/BookingContext';
import { useToast } from '../../components/Toast';
import { useAuth } from '../../contexts/AuthContext';
import Loader from '../../components/Loader';
import ShowCard from '../../components/ShowCard';
import { 
  Star, 
  Clock, 
  Calendar, 
  MapPin, 
  Play, 
  Heart, 
  Share2,
  ChevronLeft,
  Users,
  Film,
  Ticket
} from 'lucide-react';

const MovieDetail = () => {
  const { id } = useParams();
  const { selectShow } = useBooking();
  const { isAuthenticated } = useAuth();
  const { success, error } = useToast();
  
  const [movie, setMovie] = useState(null);
  const [shows, setShows] = useState([]);
  const [theaters, setTheaters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedTheater, setSelectedTheater] = useState('');
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    const loadMovieData = async () => {
      try {
        setLoading(true);
        
        // Load movie details
        const movieRes = await moviesAPI.getById(id);
        setMovie(movieRes.data);

        // Load shows and theaters
        const [showsRes, theatersRes] = await Promise.all([
          showsAPI.getAll(),
          theatersAPI.getAll()
        ]);

        const allShows = showsRes.data || [];
        const allTheaters = theatersRes.data || [];

        // Filter shows for this movie
        const movieShows = allShows.filter(show => show.movieId === parseInt(id));
        setShows(movieShows);
        setTheaters(allTheaters);

      } catch (err) {
        error('Failed to load movie details');
        console.error('Error loading movie:', err);
      } finally {
        setLoading(false);
      }
    };

    loadMovieData();
  }, [id, error]);

  const handleQuickBook = (show) => {
    if (!isAuthenticated) {
      // Redirect to login
      window.location.href = '/login';
      return;
    }

    selectShow(show);
    // Navigate to booking page
    window.location.href = `/booking/${show.id}`;
  };

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
    success(isFavorite ? 'Removed from favorites' : 'Added to favorites');
  };

  const shareMovie = () => {
    if (navigator.share) {
      navigator.share({
        title: movie.title,
        text: movie.description,
        url: window.location.href
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      success('Link copied to clipboard!');
    }
  };

  const getFilteredShows = () => {
    return shows.filter(show => {
      const showDate = new Date(show.startTime).toISOString().split('T')[0];
      const matchesDate = showDate === selectedDate;
      const matchesTheater = !selectedTheater || show.theaterId === parseInt(selectedTheater);
      return matchesDate && matchesTheater;
    });
  };

  const getTheaterName = (theaterId) => {
    const theater = theaters.find(t => t.id === theaterId);
    return theater?.name || 'Unknown Theater';
  };

  const getShowsByTheater = () => {
    const filteredShows = getFilteredShows();
    const showsByTheater = {};
    
    filteredShows.forEach(show => {
      const theaterId = show.theaterId;
      if (!showsByTheater[theaterId]) {
        showsByTheater[theaterId] = [];
      }
      showsByTheater[theaterId].push(show);
    });
    
    return showsByTheater;
  };

  const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const getAvailableDates = () => {
    const dates = new Set();
    const today = new Date();
    
    shows.forEach(show => {
      const showDate = new Date(show.startTime);
      if (showDate >= today) {
        dates.add(showDate.toISOString().split('T')[0]);
      }
    });
    
    return Array.from(dates).sort();
  };

  if (loading) {
    return <Loader fullScreen />;
  }

  if (!movie) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Movie not found</h2>
          <Link
            to="/movies"
            className="inline-flex items-center px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
          >
            Browse Movies
          </Link>
        </div>
      </div>
    );
  }

  const filteredShows = getFilteredShows();
  const showsByTheater = getShowsByTheater();
  const availableDates = getAvailableDates();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Back Button */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Link
            to="/movies"
            className="inline-flex items-center space-x-2 text-gray-600 hover:text-gray-900"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Back to Movies</span>
          </Link>
        </div>
      </div>

      {/* Movie Header */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Movie Poster */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex-shrink-0"
            >
              <div className="w-full lg:w-80 h-96 lg:h-[480px] bg-gray-100 rounded-xl overflow-hidden shadow-lg">
                {movie.poster ? (
                  <img
                    src={movie.poster}
                    alt={movie.title}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-100 to-primary-200">
                    <Film className="h-24 w-24 text-primary-400" />
                  </div>
                )}
              </div>
            </motion.div>

            {/* Movie Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex-1"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">{movie.title}</h1>
                  <div className="flex items-center space-x-4 text-gray-600">
                    {movie.genre && (
                      <span className="px-3 py-1 bg-gray-100 rounded-full text-sm">{movie.genre}</span>
                    )}
                    {movie.language && <span>{movie.language}</span>}
                    {movie.duration && (
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{formatDuration(movie.duration)}</span>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button
                    onClick={toggleFavorite}
                    className={`p-3 rounded-lg transition-colors ${
                      isFavorite
                        ? 'bg-red-100 text-red-600'
                        : 'bg-gray-100 text-gray-600 hover:bg-red-100 hover:text-red-600'
                    }`}
                  >
                    <Heart className={`h-5 w-5 ${isFavorite ? 'fill-current' : ''}`} />
                  </button>
                  <button
                    onClick={shareMovie}
                    className="p-3 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    <Share2 className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Rating */}
              {movie.rating && (
                <div className="flex items-center space-x-2 mb-6">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 ${
                          i < Math.floor(movie.rating)
                            ? 'text-yellow-500 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-lg font-semibold text-gray-900">{movie.rating}</span>
                  <span className="text-gray-600">({Math.floor(Math.random() * 1000) + 100} reviews)</span>
                </div>
              )}

              {/* Release Date */}
              {movie.releaseDate && (
                <div className="flex items-center space-x-2 text-gray-600 mb-6">
                  <Calendar className="h-5 w-5" />
                  <span>Released on {new Date(movie.releaseDate).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}</span>
                </div>
              )}

              {/* Description */}
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-gray-900 mb-3">Synopsis</h2>
                <p className="text-gray-600 leading-relaxed">{movie.description}</p>
              </div>

              {/* Quick Actions */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => {
                    const todayShows = shows.filter(show => {
                      const showDate = new Date(show.startTime).toDateString();
                      const today = new Date().toDateString();
                      return showDate === today;
                    });
                    if (todayShows.length > 0) {
                      handleQuickBook(todayShows[0]);
                    } else {
                      error('No shows available today');
                    }
                  }}
                  className="flex-1 flex items-center justify-center space-x-2 px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                >
                  <Ticket className="h-5 w-5" />
                  <span>Book Tickets</span>
                </button>
                <button
                  onClick={() => document.getElementById('showtimes').scrollIntoView({ behavior: 'smooth' })}
                  className="flex-1 flex items-center justify-center space-x-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  <Play className="h-5 w-5" />
                  <span>View Showtimes</span>
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Showtimes Section */}
      <div id="showtimes" className="bg-white border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Showtimes</h2>

          {/* Filters */}
          <div className="flex flex-col lg:flex-row gap-4 mb-8">
            {/* Date Filter */}
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">Select Date</label>
              <select
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                {availableDates.length > 0 ? (
                  availableDates.map(date => (
                    <option key={date} value={date}>
                      {new Date(date).toLocaleDateString('en-US', {
                        weekday: 'short',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </option>
                  ))
                ) : (
                  <option value="">No available dates</option>
                )}
              </select>
            </div>

            {/* Theater Filter */}
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">Theater</label>
              <select
                value={selectedTheater}
                onChange={(e) => setSelectedTheater(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="">All Theaters</option>
                {theaters.map(theater => (
                  <option key={theater.id} value={theater.id}>
                    {theater.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Shows by Theater */}
          {filteredShows.length > 0 ? (
            <div className="space-y-8">
              {Object.entries(showsByTheater).map(([theaterId, theaterShows]) => (
                <div key={theaterId}>
                  <div className="flex items-center space-x-2 mb-4">
                    <MapPin className="h-5 w-5 text-primary-600" />
                    <h3 className="text-lg font-semibold text-gray-900">
                      {getTheaterName(parseInt(theaterId))}
                    </h3>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {theaterShows
                      .sort((a, b) => new Date(a.startTime) - new Date(b.startTime))
                      .map((show) => (
                        <ShowCard
                          key={show.id}
                          show={show}
                          movie={movie}
                          theater={theaters.find(t => t.id === show.theaterId)}
                          screen={{ name: `Screen ${show.screenId}` }}
                          onBookNow={handleQuickBook}
                        />
                      ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Calendar className="h-16 w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No shows available</h3>
              <p className="text-gray-600">
                {selectedDate && selectedTheater
                  ? 'Try selecting a different date or theater'
                  : 'Check back later for showtimes'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
