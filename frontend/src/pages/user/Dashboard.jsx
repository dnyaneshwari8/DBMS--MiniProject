import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { moviesAPI, showsAPI } from '../../services/api';
import Loader from '../../components/Loader';

import { Ticket, Film, Heart } from 'lucide-react';

const UserDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [movies, setMovies] = useState([]);
  const [shows, setShows] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);

        const [moviesRes, showsRes] = await Promise.all([
          moviesAPI.getAll(),
          showsAPI.getAll(),
        ]);

        setMovies(moviesRes.data || []);
        setShows(showsRes.data || []);

        // ✅ SAFE BOOKING CALL (NO CRASH IF FAIL)
        try {
          const token = localStorage.getItem("token");

          const res = await fetch("http://localhost:9090/api/bookings/user", {
            headers: {
              Authorization: `Bearer ${token}`,
              "Content-Type": "application/json",
            },
          });

          if (res.ok) {
            const data = await res.json();
            setBookings(data || []);
          } else {
            console.log("Booking API failed:", res.status);
            setBookings([]);
          }
        } catch (err) {
          console.log("Booking fetch error:", err);
          setBookings([]);
        }

      } catch (err) {
        console.log("Dashboard error:", err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const toggleFavorite = (movieId) => {
    setFavorites(prev =>
      prev.includes(movieId)
        ? prev.filter(id => id !== movieId)
        : [...prev, movieId]
    );
  };

  if (loading) return <Loader fullScreen />;

  return (
    <div className="min-h-screen bg-gray-50">

      {/* HEADER */}
      <div className="bg-blue-600 text-white p-6">
        <h1 className="text-2xl font-bold">
          Welcome {user?.name || "User"}
        </h1>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-3 gap-4 p-6">
        <div className="bg-white p-4 rounded shadow">
          <Ticket />
          <p className="text-xl font-bold">{bookings.length}</p>
          <p>Bookings</p>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <Film />
          <p className="text-xl font-bold">{movies.length}</p>
          <p>Movies</p>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <Heart />
          <p className="text-xl font-bold">{favorites.length}</p>
          <p>Favorites</p>
        </div>
      </div>

      {/* MOVIES */}
      <div className="p-6 grid md:grid-cols-3 gap-4">
        {movies.map(movie => (
          <div key={movie.id} className="bg-white p-4 shadow rounded">

            <h2 className="font-bold">{movie.title}</h2>
            <p className="text-sm text-gray-600">{movie.genre}</p>

            <button
              onClick={() => toggleFavorite(movie.id)}
              className="mt-2 text-red-500"
            >
              {favorites.includes(movie.id) ? "❤️ Favorited" : "🤍 Favorite"}
            </button>

          
          </div>
        ))}
      </div>

      {/* BOOKINGS (SIMPLE) */}
      <div className="p-6">
        <h2 className="text-xl font-bold mb-4">My Bookings</h2>

        {bookings.length === 0 ? (
          <p className="text-gray-500">No bookings found</p>
        ) : (
          bookings.map(b => (
            <div key={b.id} className="bg-white p-3 mb-2 shadow rounded">
              <p><b>Booking ID:</b> {b.id}</p>
              <p><b>Show:</b> {b.showId}</p>
              <p><b>Status:</b> {b.status}</p>
            </div>
          ))
        )}
      </div>

    </div>
  );
};

export default UserDashboard;