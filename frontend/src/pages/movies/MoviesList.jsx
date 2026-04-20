import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { moviesAPI, showsAPI } from "../../services/api";
import Loader from "../../components/Loader";


const MoviesList = () => {
  const [movies, setMovies] = useState([]);
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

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
      } catch (err) {
        console.error("Error loading data:", err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // 🔥 merge show + movie (IMPORTANT FIXED LOGIC)
  const enrichedShows = shows.map((show) => {
    const movie =
      movies.find((m) => m.id === show.movieId || m.id === show.movie?.id) ||
      null;

    return {
      ...show,
      movie,
    };
  });

  const handleBookNow = (show) => {
    // 🚨 IMPORTANT: this is what you were missing
    navigate(`/booking/${show.id}`);
  };

  if (loading) return <Loader fullScreen />;

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold mb-6">Now Showing</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {enrichedShows.map((show) => (
          <div
            key={show.id}
            className="bg-white rounded-xl shadow-md overflow-hidden"
          >
            {/* 🎬 POSTER */}
            <div className="h-56 bg-gray-200">
              {show.movie?.poster ? (
                <img
                  src={show.movie.poster}
                  alt={show.movie.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex items-center justify-center h-full text-gray-500">
                  No Poster
                </div>
              )}
            </div>

            {/* 🎬 CONTENT */}
            <div className="p-4 space-y-2">
              <h2 className="text-xl font-semibold">
                {show.movie?.title || "Unknown Movie"}
              </h2>

              <p className="text-sm text-gray-600">
                Genre: {show.movie?.genre || "N/A"}
              </p>

              <p className="text-sm text-gray-600">
                Duration: {show.movie?.duration || "N/A"} min
              </p>

              <p className="text-sm text-gray-600">
                Language: {show.movie?.language || "N/A"}
              </p>

              {/* 🎟 SHOW INFO */}
              <div className="mt-2 border-t pt-2">
                <p className="text-sm">
                  <b>Show Time:</b>{" "}
                  {new Date(show.showTime || show.startTime).toLocaleString()}
                </p>

                <p className="text-sm">
                  <b>Price:</b> ₹{show.price}
                </p>

                <p className="text-sm">
                  <b>Screen:</b>{" "}
                  {show.screen?.screenName || show.screen?.name || "N/A"}
                </p>

                <p className="text-sm">
                  <b>Theater:</b> {show.theater?.name || "N/A"}
                </p>
              </div>

              {/* ✅ FIXED BUTTON */}
              <button
  onClick={() => navigate(`/booking/${show.id}`)}
  className="w-full mt-3 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
>
  Book Now
</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MoviesList;