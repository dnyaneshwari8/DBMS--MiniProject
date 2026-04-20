import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const BookingPage = () => {
  const { showId } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [booking, setBooking] = useState(null);

  // ✅ BOOK
  const handleBook = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const res = await fetch(
        "http://localhost:9090/api/bookings/book",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            showId: Number(showId),
          }),
        }
      );

      if (!res.ok) {
        throw new Error("Booking failed");
      }

      const data = await res.json();
      setBooking(data);

      alert("Booking Successful 🎉");

      // change this route if needed
      navigate("/profile");

    } catch (err) {
      console.error(err);
      alert("Booking Failed ❌ Check backend or token");
    } finally {
      setLoading(false);
    }
  };

  // ❌ CANCEL
  const handleCancel = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch(
        `http://localhost:9090/api/bookings/cancel/${booking.id}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!res.ok) {
        throw new Error("Cancel failed");
      }

      alert("Cancelled ❌");
      setBooking(null);

    } catch (err) {
      console.error(err);
      alert("Cancel Failed ❌");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-6 rounded-xl shadow-md w-96 text-center">

        <h1 className="text-2xl font-bold mb-4">
          Booking Page
        </h1>

        <p className="mb-2">Show ID: {showId}</p>

        <button
          onClick={handleBook}
          disabled={loading}
          className="w-full bg-green-600 text-white py-2 rounded-lg"
        >
          {loading ? "Booking..." : "Confirm Booking"}
        </button>

        {booking?.id && (
          <button
            onClick={handleCancel}
            className="w-full mt-3 bg-red-500 text-white py-2 rounded-lg"
          >
            Cancel Booking
          </button>
        )}

      </div>
    </div>
  );
};

export default BookingPage;