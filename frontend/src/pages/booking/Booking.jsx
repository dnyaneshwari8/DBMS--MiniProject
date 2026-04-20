import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { showsAPI, moviesAPI, theatersAPI, screensAPI } from "../../services/api";
import { useAuth } from "../../contexts/AuthContext";
import { useToast } from "../../components/Toast";
import Loader from "../../components/Loader";

const Booking = () => {
  const { showId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { success, error } = useToast();

  const [show, setShow] = useState(null);
  const [movie, setMovie] = useState(null);
  const [theater, setTheater] = useState(null);
  const [screen, setScreen] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    const loadData = async () => {
      try {
        setLoading(true);

        const showRes = await showsAPI.getById(showId);
        const showData = showRes.data;
        setShow(showData);

        // ✅ FIXED MAPPING (IMPORTANT)
        const [movieRes, screenRes] = await Promise.all([
          moviesAPI.getById(showData.movie.id),
          screensAPI.getById(showData.screen.id),
        ]);

        const theaterRes = await theatersAPI.getById(
          showData.screen.theater.id
        );

        setMovie(movieRes.data);
        setScreen(screenRes.data);
        setTheater(theaterRes.data);
      } catch (err) {
        console.error(err);
        error("Failed to load booking");
        navigate("/movies");
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [showId, user]);

  const handleFakeBooking = () => {
    success("Booking successful 🎉 (demo)");
    setTimeout(() => navigate("/"), 1500);
  };

  if (loading) return <Loader fullScreen />;

  if (!show || !movie || !theater || !screen) {
    return <div className="p-6">Show not found</div>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">{movie.title}</h1>

      <p>Theater: {theater.name}</p>
      <p>Screen: {screen.screenName}</p>
      <p>Price: ₹{show.price}</p>

      <button
        onClick={handleFakeBooking}
        className="bg-green-600 text-white px-4 py-2 mt-4"
      >
        Confirm Booking
      </button>
    </div>
  );
};

export default Booking;