import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { showsAPI, moviesAPI, theatersAPI } from "../services/api";
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "../components/Toast";
import SeatMap from "../components/booking/SeatMap";
import Loader from "../components/Loader";
import { 
  Calendar, 
  MapPin, 
  Clock, 
  ChevronLeft,
  Info,
  CreditCard,
  Ticket
} from 'lucide-react';

const BookingPage = () => {
  const { showId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { success, error } = useToast();

  const [loading, setLoading] = useState(true);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [show, setShow] = useState(null);
  const [movie, setMovie] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  
  const TICKET_PRICE = 150; // Base price
  const VIP_SURCHARGE = 100;

  useEffect(() => {
    const loadBookingData = async () => {
      try {
        setLoading(true);
        const showRes = await showsAPI.getById(showId);
        setShow(showRes.data);
        
        const movieRes = await moviesAPI.getById(showRes.data.movie.id);
        setMovie(movieRes.data);
      } catch (err) {
        console.error(err);
        error("Failed to load show details");
        navigate("/movies");
      } finally {
        setLoading(false);
      }
    };
    loadBookingData();
  }, [showId]);

  const handleSeatClick = (seatId) => {
    if (selectedSeats.includes(seatId)) {
      setSelectedSeats(prev => prev.filter(s => s !== seatId));
    } else {
      if (selectedSeats.length >= 10) {
        error("Maximum 10 seats allowed per booking");
        return;
      }
      setSelectedSeats(prev => [...prev, seatId]);
    }
  };

  const calculateTotal = () => {
    return selectedSeats.reduce((total, seat) => {
      const isVIP = seat.startsWith('A') || seat.startsWith('B');
      return total + TICKET_PRICE + (isVIP ? VIP_SURCHARGE : 0);
    }, 0);
  };

  const handleConfirmBooking = async () => {
    if (selectedSeats.length === 0) {
      error("Please select at least one seat");
      return;
    }

    try {
      setBookingLoading(true);
      const token = localStorage.getItem("token");

      // In a real app, we'd send selectedSeats to the backend
      // For now, we simulate multiple bookings or one booking with seat info
      const res = await fetch("http://localhost:9090/api/bookings/book", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          showId: Number(showId),
          userId: user.id,
          // Note: Backend might need updates to store seat numbers
        }),
      });

      if (!res.ok) throw new Error("Booking failed");

      success(`Successfully booked ${selectedSeats.length} seats! 🎉`);
      setTimeout(() => navigate("/profile"), 2000);
    } catch (err) {
      console.error(err);
      error("Failed to process booking. Please try again.");
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) return <Loader fullScreen />;

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header / Back */}
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-slate-400 hover:text-white mb-8 transition-colors group"
        >
          <ChevronLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Movie</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left: Seat Selection */}
          <div className="lg:col-span-2 space-y-8">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-3xl font-black">Select Your Seats</h1>
              <div className="flex gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-indigo-500"></div>
                  <span className="text-slate-400">Selected</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-slate-700"></div>
                  <span className="text-slate-400">Available</span>
                </div>
              </div>
            </div>

            <SeatMap 
              selectedSeats={selectedSeats}
              onSeatClick={handleSeatClick}
              bookedSeats={['C4', 'C5', 'D8', 'D9']} // Demo booked seats
            />
          </div>

          {/* Right: Booking Summary */}
          <div className="space-y-6">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-card rounded-[2.5rem] p-8 sticky top-24"
            >
              <div className="flex gap-4 mb-8">
                <img 
                  src={movie?.poster || 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80'} 
                  alt={movie?.title}
                  className="w-24 h-32 rounded-2xl object-cover shadow-lg"
                />
                <div>
                  <h2 className="text-xl font-bold mb-2 line-clamp-2">{movie?.title}</h2>
                  <div className="space-y-1 text-slate-400 text-sm">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3 h-3" />
                      <span>{show?.screen?.theater?.name || 'Grand Cinema'}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3 h-3" />
                      <span>{new Date(show?.startTime).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-3 h-3" />
                      <span>{new Date(show?.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-800 pt-6 mb-8">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-4">Booking Details</h3>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Selected Seats</span>
                    <span className="font-mono text-indigo-400 font-bold">
                      {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Total Tickets</span>
                    <span className="font-bold">{selectedSeats.length}</span>
                  </div>
                  <div className="flex justify-between items-center pt-4 border-t border-slate-800">
                    <span className="text-lg font-bold">Total Amount</span>
                    <span className="text-3xl font-black text-indigo-400">₹{calculateTotal()}</span>
                  </div>
                </div>
              </div>

              <button
                onClick={handleConfirmBooking}
                disabled={selectedSeats.length === 0 || bookingLoading}
                className={`
                  w-full py-5 rounded-2xl font-black text-lg transition-all flex items-center justify-center gap-3
                  ${selectedSeats.length > 0 
                    ? 'bg-indigo-600 hover:bg-indigo-500 shadow-xl shadow-indigo-500/20 active:scale-95' 
                    : 'bg-slate-800 text-slate-500 cursor-not-allowed'}
                `}
              >
                {bookingLoading ? (
                  <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>
                    <CreditCard className="w-6 h-6" />
                    CONFIRM & PAY
                  </>
                )}
              </button>
              
              <p className="text-center text-[10px] text-slate-500 mt-6 uppercase tracking-widest font-bold">
                Safe & Secure Checkout • Instant E-Ticket
              </p>
            </motion.div>
            
            {/* Promo Card */}
            <div className="bg-gradient-to-br from-rose-500/10 to-indigo-500/10 border border-slate-800/50 rounded-3xl p-6 flex gap-4 items-center">
              <div className="p-3 bg-amber-500/20 text-amber-500 rounded-2xl">
                <Ticket className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm">Loyalty Points</h4>
                <p className="text-xs text-slate-400">Earn 50 points with this booking</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Background Glow */}
      <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
      <div className="fixed bottom-0 left-0 w-[500px] h-[500px] bg-rose-600/5 rounded-full blur-[120px] -z-10 pointer-events-none"></div>
    </div>
  );
};

export default BookingPage;