import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../components/Toast';
import Loader from '../components/Loader';

import {
  User,
  Ticket,
  Clock,
  DollarSign
} from 'lucide-react';

const Profile = () => {
  const { user, logout } = useAuth();
  const { error } = useToast();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        setLoading(true);

        const token = localStorage.getItem("token");

        const res = await fetch("http://localhost:9090/api/bookings/user", {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        if (!res.ok) {
          console.log("Booking API failed:", res.status);
          setBookings([]);
          return;
        }

        const data = await res.json();
        setBookings(data || []);

      } catch (err) {
        console.log("Profile error:", err);
        error("Failed to load profile data");
        setBookings([]);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const handleLogout = () => {
    logout();
    window.location.href = "/login";
  };

  if (loading) return <Loader fullScreen />;

  return (
    <div className="min-h-screen bg-gray-50">

      {/* HEADER */}
      <div className="bg-blue-600 text-white p-6">
        <h1 className="text-2xl font-bold">
          My Profile
        </h1>
        <p>{user?.name}</p>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-3 gap-4 p-6">

        <div className="bg-white p-4 rounded shadow">
          <User />
          <p className="text-xl font-bold">{user?.email}</p>
          <p>Email</p>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <Ticket />
          <p className="text-xl font-bold">{bookings.length}</p>
          <p>Bookings</p>
        </div>

        <div className="bg-white p-4 rounded shadow">
          <DollarSign />
          <p className="text-xl font-bold">
            ₹{bookings.length * 200}
          </p>
          <p>Estimated Spend</p>
        </div>

      </div>

      {/* BOOKINGS */}
      <div className="p-6">
        <h2 className="text-xl font-bold mb-4">
          Booking History
        </h2>

        {bookings.length === 0 ? (
          <p className="text-gray-500">No bookings found</p>
        ) : (
          bookings.map((b) => (
            <div key={b.id} className="bg-white p-3 mb-2 shadow rounded">

              <p><b>Booking ID:</b> {b.id}</p>
              <p><b>Show ID:</b> {b.showId}</p>
              <p><b>Status:</b> {b.status}</p>

              <div className="flex items-center gap-2 text-sm text-gray-600">
                <Clock size={14} />
                {b.bookingTime}
              </div>

            </div>
          ))
        )}
      </div>

      {/* LOGOUT */}
      <div className="p-6">
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>

    </div>
  );
};

export default Profile;