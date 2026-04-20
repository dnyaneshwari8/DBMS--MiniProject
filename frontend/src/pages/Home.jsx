import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { moviesAPI, showsAPI, theatersAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import { useBooking } from '../contexts/BookingContext';
import { useToast } from '../components/Toast';
import MovieCard from '../components/MovieCard';
import Loader from '../components/Loader';
import { 
  Play, 
  Star, 
  TrendingUp, 
  Calendar, 
  MapPin, 
  Clock,
  ChevronRight,
  Film,
  Users
} from 'lucide-react';

const Home = () => {
  const [movies, setMovies] = useState([]);
  const [shows, setShows] = useState([]);
  const [theaters, setTheaters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const { isAuthenticated, user } = useAuth();
  const { selectShow } = useBooking();
  const { success } = useToast();

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);
        
        // Load data in parallel
        const [moviesRes, showsRes, theatersRes] = await Promise.all([
          moviesAPI.getAll(),
          showsAPI.getAll(),
          theatersAPI.getAll()
        ]);

        setMovies(moviesRes.data.slice(0, 8)); // Show first 8 movies
        setShows(showsRes.data.slice(0, 6)); // Show first 6 shows
        setTheaters(theatersRes.data.slice(0, 4)); // Show first 4 theaters
        
        setError(null);
      } catch (err) {
        setError('Failed to load data');
        console.error('Error loading home data:', err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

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

  const getTopRatedMovies = () => {
    return movies
      .filter(movie => movie.rating)
      .sort((a, b) => (b.rating || 0) - (a.rating || 0))
      .slice(0, 4);
  };

  const getUpcomingMovies = () => {
    const today = new Date();
    return movies
      .filter(movie => new Date(movie.releaseDate) > today)
      .slice(0, 4);
  };

  const getTodayShows = () => {
    const today = new Date().toDateString();
    return shows.filter(show => 
      new Date(show.startTime).toDateString() === today
    ).slice(0, 3);
  };

  if (loading) {
    return <Loader fullScreen />;
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 mb-4">{error}</div>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  const topRatedMovies = getTopRatedMovies();
  const upcomingMovies = getUpcomingMovies();
  const todayShows = getTodayShows();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-600 via-primary-700 to-primary-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Your Premium Movie Experience
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100 max-w-3xl mx-auto">
              Book tickets for the latest movies at your favorite theaters with just a few clicks
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/movies"
                className="inline-flex items-center justify-center px-8 py-3 bg-white text-primary-700 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
              >
                <Film className="h-5 w-5 mr-2" />
                Browse Movies
              </Link>
              {isAuthenticated ? (
                <Link
                  to="/user/dashboard"
                  className="inline-flex items-center justify-center px-8 py-3 bg-primary-500 text-white rounded-lg font-semibold hover:bg-primary-400 transition-colors"
                >
                  <Users className="h-5 w-5 mr-2" />
                  My Dashboard
                </Link>
              ) : (
                <Link
                  to="/login"
                  className="inline-flex items-center justify-center px-8 py-3 bg-primary-500 text-white rounded-lg font-semibold hover:bg-primary-400 transition-colors"
                >
                  Sign In
                </Link>
              )}
            </div>
          </motion.div>
        </div>
        
        {/* Animated Background Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-white opacity-10 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-white opacity-10 rounded-full animate-pulse delay-75"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-white opacity-10 rounded-full animate-pulse delay-150"></div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-center"
            >
              <div className="text-3xl font-bold text-primary-600 mb-2">{movies.length}+</div>
              <div className="text-gray-600">Movies</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center"
            >
              <div className="text-3xl font-bold text-primary-600 mb-2">{theaters.length}+</div>
              <div className="text-gray-600">Theaters</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-center"
            >
              <div className="text-3xl font-bold text-primary-600 mb-2">{shows.length}+</div>
              <div className="text-gray-600">Shows Today</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="text-center"
            >
              <div className="text-3xl font-bold text-primary-600 mb-2">24/7</div>
              <div className="text-gray-600">Support</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Top Rated Movies */}
      {topRatedMovies.length > 0 && (
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center justify-between mb-8"
            >
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Top Rated Movies</h2>
                <p className="text-gray-600">Discover the highest-rated films</p>
              </div>
              <Link
                to="/movies"
                className="flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-medium"
              >
                <span>View All</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
            </motion.div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {topRatedMovies.map((movie, index) => (
                <motion.div
                  key={movie.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <MovieCard 
                    movie={movie} 
                    shows={shows.filter(show => show.movieId === movie.id)}
                    onQuickBook={handleQuickBook}
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Today's Shows */}
      {todayShows.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center justify-between mb-8"
            >
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Today's Shows</h2>
                <p className="text-gray-600">Catch a movie today</p>
              </div>
              <Link
                to="/movies"
                className="flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-medium"
              >
                <span>View All</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
            </motion.div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {todayShows.map((show, index) => (
                <motion.div
                  key={show.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {show.movie?.title || 'Movie Title'}
                    </h3>
                    <div className="text-primary-600 font-bold">
                      ${show.price}
                    </div>
                  </div>
                  <div className="space-y-2 text-sm text-gray-600 mb-4">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4" />
                      <span>{new Date(show.startTime).toLocaleTimeString('en-US', {
                        hour: '2-digit',
                        minute: '2-digit'
                      })}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4" />
                      <span>{show.theater?.name || 'Theater'}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleQuickBook(show)}
                    className="w-full py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                  >
                    Book Now
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Upcoming Movies */}
      {upcomingMovies.length > 0 && (
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex items-center justify-between mb-8"
            >
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Coming Soon</h2>
                <p className="text-gray-600">Get ready for upcoming releases</p>
              </div>
              <Link
                to="/movies"
                className="flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-medium"
              >
                <span>View All</span>
                <ChevronRight className="h-4 w-4" />
              </Link>
            </motion.div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {upcomingMovies.map((movie, index) => (
                <motion.div
                  key={movie.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                >
                  <MovieCard movie={movie} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary-600 to-primary-700 text-white">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold mb-4">
              Ready for Your Next Movie Experience?
            </h2>
            <p className="text-xl mb-8 text-primary-100">
              Join thousands of movie lovers who book with us every day
            </p>
            <Link
              to={isAuthenticated ? "/movies" : "/register"}
              className="inline-flex items-center justify-center px-8 py-3 bg-white text-primary-700 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              {isAuthenticated ? 'Browse Movies' : 'Get Started Now'}
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
