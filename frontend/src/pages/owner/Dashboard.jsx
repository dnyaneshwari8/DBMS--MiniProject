import React, { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "../../contexts/AuthContext";
import { useToast } from "../../components/Toast";
import Loader from "../../components/Loader";

const API = "http://localhost:9090/api";

const OwnerDashboard = () => {
  const { user } = useAuth();
  const { success, error } = useToast();

  const [loading, setLoading] = useState(true);

  const [theaters, setTheaters] = useState([]);
  const [screens, setScreens] = useState([]);
  const [movies, setMovies] = useState([]);
  const [cities, setCities] = useState([]);

  const [selectedTheater, setSelectedTheater] = useState("");
  const [selectedScreen, setSelectedScreen] = useState("");

  const [theaterData, setTheaterData] = useState({
    name: "",
    location: "",
    cityId: "",
  });

  const [screenData, setScreenData] = useState({
    screenName: "",
    totalSeats: "",
  });

  const [showData, setShowData] = useState({
    showTime: "",
    price: "",
    movieId: "",
  });

  const token = localStorage.getItem("token");

  // 🔥 LOAD DATA
  const loadData = async () => {
    try {
      setLoading(true);

      const [tRes, sRes, mRes, cRes] = await Promise.all([
        axios.get(`${API}/theaters`),
        axios.get(`${API}/screens`),
        axios.get(`${API}/movies`),
        axios.get(`${API}/cities`),
      ]);

      const ownerTheaters = tRes.data.filter(
        (t) => t.ownerId === user?.id
      );

      setTheaters(ownerTheaters);
      setScreens(sRes.data);
      setMovies(mRes.data);
      setCities(cRes.data);

    } catch (err) {
      console.error(err);
      error("Failed to load data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?.id) loadData();
  }, [user]);

  // 🔥 FILTER SCREENS
  const filteredScreens = screens.filter(
    (s) => s.theater?.id == selectedTheater
  );

  // 🔥 ADD THEATER
  const handleAddTheater = async () => {
    if (!theaterData.name || !theaterData.cityId) {
      return error("Fill all fields");
    }

    try {
      const res = await axios.post(
        `${API}/theaters`,
        {
          name: theaterData.name,
          location: theaterData.location,
          city: { id: theaterData.cityId },
          ownerId: user.id,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setTheaters((prev) => [...prev, res.data]);
      success("Theater added");

      setTheaterData({ name: "", location: "", cityId: "" });

    } catch {
      error("Failed to add theater");
    }
  };

  // 🔥 ADD SCREEN
  const handleAddScreen = async () => {
    if (!selectedTheater) return error("Select theater");

    try {
      const res = await axios.post(
        `${API}/screens`,
        {
          screenName: screenData.screenName,
          totalSeats: Number(screenData.totalSeats),
          theater: { id: selectedTheater },
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setScreens((prev) => [...prev, res.data]);
      success("Screen added");

      setScreenData({ screenName: "", totalSeats: "" });

    } catch {
      error("Failed to add screen");
    }
  };

  // 🔥 ADD SHOW
  const handleAddShow = async () => {
    if (!selectedScreen) return error("Select screen");

    try {
      await axios.post(
        `${API}/shows`,
        {
          showTime: showData.showTime,
          price: Number(showData.price),
          screen: { id: selectedScreen },
          movie: { id: showData.movieId },
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      success("Show added");

      setShowData({ showTime: "", price: "", movieId: "" });

    } catch {
      error("Failed to add show");
    }
  };

  // 🔥 GENERATE SEATS (SMART LOGIC)
  const handleGenerateSeats = async () => {
    if (!selectedScreen) return error("Select screen");

    try {
      const screen = screens.find(s => s.id == selectedScreen);

      if (!screen) return error("Screen not found");

      const totalSeats = screen.totalSeats;

      if (!totalSeats || totalSeats <= 0) {
        return error("Invalid seat count in screen");
      }

      // ✅ Check if seats already exist
      const existing = await axios.get(
        `${API}/seats/screen/${selectedScreen}`
      );

      if (existing.data.length > 0) {
        return error("Seats already generated for this screen");
      }

      // ✅ Generate seats automatically
      await Promise.all(
        Array.from({ length: totalSeats }, (_, i) =>
          axios.post(`${API}/seats`, {
            screenId: selectedScreen,
            seatNumber: `A${i + 1}`,
            seatType: "NORMAL",
            status: "AVAILABLE", // 🔥 IMPORTANT
          })
        )
      );

      success(`All ${totalSeats} seats generated`);

    } catch (err) {
      console.error(err);
      error("Seat generation failed");
    }
  };

  if (loading) return <Loader fullScreen />;

  return (
    <div className="p-6 space-y-6 bg-gray-100 min-h-screen">
      <h1 className="text-2xl font-bold">Owner Dashboard</h1>

      {/* 🎭 ADD THEATER */}
      <div className="bg-white p-4 rounded shadow">
        <h2>Add Theater</h2>

        <input
          placeholder="Name"
          value={theaterData.name}
          onChange={(e) =>
            setTheaterData({ ...theaterData, name: e.target.value })
          }
          className="border p-2 mr-2"
        />

        <input
          placeholder="Location"
          value={theaterData.location}
          onChange={(e) =>
            setTheaterData({ ...theaterData, location: e.target.value })
          }
          className="border p-2 mr-2"
        />

        <select
          value={theaterData.cityId}
          onChange={(e) =>
            setTheaterData({ ...theaterData, cityId: e.target.value })
          }
          className="border p-2 mr-2"
        >
          <option value="">Select City</option>
          {cities.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        <button
          onClick={handleAddTheater}
          className="bg-indigo-600 text-white px-4 py-2"
        >
          Add
        </button>
      </div>

      {/* 🎭 SELECT THEATER */}
      <select
        value={selectedTheater}
        onChange={(e) => setSelectedTheater(e.target.value)}
        className="p-2 border"
      >
        <option value="">Select Theater</option>
        {theaters.map((t) => (
          <option key={t.id} value={t.id}>
            {t.name}
          </option>
        ))}
      </select>

      {/* 🎬 ADD SCREEN */}
      <div className="bg-white p-4 shadow">
        <h2>Add Screen</h2>

        <input
          placeholder="Screen Name"
          value={screenData.screenName}
          onChange={(e) =>
            setScreenData({ ...screenData, screenName: e.target.value })
          }
        />

        <input
          placeholder="Total Seats"
          value={screenData.totalSeats}
          onChange={(e) =>
            setScreenData({ ...screenData, totalSeats: e.target.value })
          }
        />

        <button onClick={handleAddScreen}>Add</button>
      </div>

      {/* 🎥 SELECT SCREEN */}
      <select
        value={selectedScreen}
        onChange={(e) => setSelectedScreen(e.target.value)}
        className="p-2 border"
      >
        <option value="">Select Screen</option>
        {filteredScreens.map((s) => (
          <option key={s.id} value={s.id}>
            {s.screenName}
          </option>
        ))}
      </select>

      {/* 🎞 ADD SHOW */}
      <div className="bg-white p-4 shadow">
        <h2>Add Show</h2>

        <input
          type="datetime-local"
          value={showData.showTime}
          onChange={(e) =>
            setShowData({ ...showData, showTime: e.target.value })
          }
        />

        <select
          value={showData.movieId}
          onChange={(e) =>
            setShowData({ ...showData, movieId: e.target.value })
          }
        >
          <option value="">Select Movie</option>
          {movies.map((m) => (
            <option key={m.id} value={m.id}>
              {m.title}
            </option>
          ))}
        </select>

        <input
          placeholder="Price"
          value={showData.price}
          onChange={(e) =>
            setShowData({ ...showData, price: e.target.value })
          }
        />

        <button onClick={handleAddShow}>Add</button>
      </div>

      {/* 💺 GENERATE SEATS */}
      <div className="bg-white p-4 shadow">
        <h2>Generate Seats</h2>

        <button onClick={handleGenerateSeats}>
          Generate Automatically
        </button>
      </div>
    </div>
  );
};

export default OwnerDashboard;