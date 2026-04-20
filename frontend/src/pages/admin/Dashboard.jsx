import React, { useEffect, useState } from "react";
import {
  moviesAPI,
  theatersAPI,
  showsAPI,
  citiesAPI,
} from "../../services/api";

import AddMovie from "./AddMovie";

const Dashboard = () => {
  const [movies, setMovies] = useState([]);
  const [stats, setStats] = useState({
    movies: 0,
    theaters: 0,
    shows: 0,
    cities: 0,
  });

  const [loading, setLoading] = useState(true);

  // ✅ FETCH DATA FUNCTION (Reusable)
  const fetchData = async () => {
    try {
      setLoading(true);

      const [moviesRes, theatersRes, showsRes, citiesRes] =
        await Promise.all([
          moviesAPI.getAll(),
          theatersAPI.getAll(),
          showsAPI.getAll(),
          citiesAPI.getAll(),
        ]);

      setMovies(moviesRes.data || []);

      setStats({
        movies: moviesRes.data.length,
        theaters: theatersRes.data.length,
        shows: showsRes.data.length,
        cities: citiesRes.data.length,
      });
    } catch (err) {
      console.error("Dashboard error:", err);
      alert("Server not responding");
    } finally {
      setLoading(false);
    }
  };

  // ✅ LOAD DATA ON START
  useEffect(() => {
    fetchData();
  }, []);

  // ✅ DELETE MOVIE
  const handleDelete = async (id) => {
    try {
      await moviesAPI.delete(id);
      setMovies((prev) => prev.filter((m) => m.id !== id));
      alert("Movie deleted");
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    }
  };

  if (loading) return <h2 className="p-6">Loading...</h2>;

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

      {/* ✅ STATS */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <div className="bg-white p-4 shadow rounded">
          Movies: {stats.movies}
        </div>
        <div className="bg-white p-4 shadow rounded">
          Theaters: {stats.theaters}
        </div>
        <div className="bg-white p-4 shadow rounded">
          Shows: {stats.shows}
        </div>
        <div className="bg-white p-4 shadow rounded">
          Cities: {stats.cities}
        </div>
      </div>

      {/* 🎬 ADD MOVIE (ONLY COMPONENT USED) */}
      <div className="mb-6">
        <AddMovie onSuccess={fetchData} />
      </div>

      {/* 🎬 MOVIES TABLE */}
      <div className="bg-white p-4 shadow rounded">
        <h2 className="mb-4 font-semibold text-lg">Movies List</h2>

        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th className="py-2">Poster</th>
              <th>Title</th>
              <th>Genre</th>
              <th>Duration</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {movies.map((m) => (
              <tr key={m.id} className="border-b">
                {/* ✅ POSTER DISPLAY */}
                <td className="py-2">
                  {m.poster ? (
                    <img
                      src={m.poster}
                      alt={m.title}
                      className="w-12 h-16 object-cover rounded"
                    />
                  ) : (
                    <span className="text-gray-400">No Image</span>
                  )}
                </td>

                <td>{m.title}</td>
                <td>{m.genre}</td>
                <td>{m.duration}</td>

                <td>
                  <button
                    onClick={() => handleDelete(m.id)}
                    className="text-red-500 hover:underline"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {movies.length === 0 && (
          <p className="text-center text-gray-500 mt-4">
            No movies available
          </p>
        )}
      </div>
    </div>
  );
};

export default Dashboard;