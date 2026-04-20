import React from 'react';
import { motion } from 'framer-motion';
import { useBooking } from '../contexts/BookingContext';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  CreditCard, 
  Ticket,
  CheckCircle,
  ArrowRight,
  Film
} from 'lucide-react';

const BookingSummary = ({ onConfirm, onBack, loading = false }) => {
  const { selectedShow, selectedSeats, totalAmount, getSeatSelectionSummary } = useBooking();
  
  const summary = getSeatSelectionSummary();

  if (!selectedShow || selectedSeats.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="text-center py-8">
          <Ticket className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">No seats selected</p>
        </div>
      </div>
    );
  }

  const formatTime = (timeString) => {
    return new Date(timeString).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatDate = (timeString) => {
    return new Date(timeString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price);
  };

  const convenienceFee = 2.50;
  const taxes = totalAmount * 0.08; // 8% tax
  const grandTotal = totalAmount + convenienceFee + taxes;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden"
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-700 text-white p-6">
        <h3 className="text-xl font-bold mb-2">Booking Summary</h3>
        <div className="flex items-center space-x-2 text-primary-100">
          <CheckCircle className="h-4 w-4" />
          <span className="text-sm">Review your booking details</span>
        </div>
      </div>

      <div className="p-6">
        {/* Movie Details */}
        <div className="mb-6">
          <div className="flex items-start space-x-4">
            <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <Film className="h-8 w-8 text-gray-400" />
            </div>
            <div className="flex-1">
              <h4 className="text-lg font-bold text-gray-900 mb-1">
                {selectedShow.movie?.title || 'Movie Title'}
              </h4>
              <div className="text-sm text-gray-600 space-y-1">
                {selectedShow.movie?.genre && (
                  <p>{selectedShow.movie.genre} • {selectedShow.movie?.duration} min</p>
                )}
                {selectedShow.movie?.language && (
                  <p>Language: {selectedShow.movie.language}</p>
                )}
                {selectedShow.movie?.rating && (
                  <div className="flex items-center space-x-1">
                    <span className="text-yellow-500">★</span>
                    <span>{selectedShow.movie.rating}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Show Details */}
        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
          <h4 className="font-semibold text-gray-900 mb-3">Show Details</h4>
          <div className="space-y-2">
            <div className="flex items-center space-x-3 text-sm">
              <Calendar className="h-4 w-4 text-gray-400" />
              <span className="text-gray-600">Date:</span>
              <span className="font-medium">{formatDate(selectedShow.startTime)}</span>
            </div>
            <div className="flex items-center space-x-3 text-sm">
              <Clock className="h-4 w-4 text-gray-400" />
              <span className="text-gray-600">Time:</span>
              <span className="font-medium">
                {formatTime(selectedShow.startTime)} - {formatTime(selectedShow.endTime)}
              </span>
            </div>
            <div className="flex items-center space-x-3 text-sm">
              <MapPin className="h-4 w-4 text-gray-400" />
              <span className="text-gray-600">Theater:</span>
              <span className="font-medium">{selectedShow.theater?.name || 'Theater'}</span>
            </div>
            <div className="flex items-center space-x-3 text-sm">
              <Users className="h-4 w-4 text-gray-400" />
              <span className="text-gray-600">Screen:</span>
              <span className="font-medium">
                {selectedShow.screen?.name || `Screen ${selectedShow.screen?.id}`}
              </span>
            </div>
          </div>
        </div>

        {/* Selected Seats */}
        <div className="mb-6">
          <h4 className="font-semibold text-gray-900 mb-3">Selected Seats ({selectedSeats.length})</h4>
          <div className="flex flex-wrap gap-2">
            {selectedSeats.map((seat) => (
              <div
                key={seat.id}
                className="px-3 py-2 bg-blue-50 text-blue-700 rounded-lg border border-blue-200"
              >
                <div className="text-sm font-semibold">{seat.id}</div>
                <div className="text-xs text-blue-600">
                  {seat.type === 'premium' ? 'Premium' : 'Regular'}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Price Breakdown */}
        <div className="mb-6 p-4 bg-gray-50 rounded-lg">
          <h4 className="font-semibold text-gray-900 mb-3">Price Details</h4>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Ticket Price ({selectedSeats.length} seats)</span>
              <span className="font-medium">{formatPrice(totalAmount)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Convenience Fee</span>
              <span className="font-medium">{formatPrice(convenienceFee)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Taxes (8%)</span>
              <span className="font-medium">{formatPrice(taxes)}</span>
            </div>
            <div className="border-t pt-2 mt-2">
              <div className="flex justify-between">
                <span className="font-semibold text-gray-900">Total Amount</span>
                <span className="text-xl font-bold text-primary-600">{formatPrice(grandTotal)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Method */}
        <div className="mb-6">
          <h4 className="font-semibold text-gray-900 mb-3">Payment Method</h4>
          <div className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg">
            <CreditCard className="h-5 w-5 text-gray-400" />
            <span className="text-sm text-gray-600">Credit/Debit Card</span>
            <div className="ml-auto">
              <span className="text-xs text-gray-500">Secure payment</span>
            </div>
          </div>
        </div>

        {/* Terms */}
        <div className="mb-6">
          <label className="flex items-start space-x-3 text-sm text-gray-600">
            <input type="checkbox" className="mt-1 rounded border-gray-300 text-primary-600 focus:ring-primary-500" />
            <span>
              I agree to the terms and conditions and cancellation policy. 
              I understand that this booking is non-refundable.
            </span>
          </label>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-3">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onBack}
            disabled={loading}
            className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg font-medium hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            <ArrowRight className="h-4 w-4 rotate-180" />
            <span>Back</span>
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onConfirm}
            disabled={loading}
            className="flex-1 px-6 py-3 bg-primary-600 text-white rounded-lg font-medium hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            {loading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                <span>Processing...</span>
              </>
            ) : (
              <>
                <CreditCard className="h-4 w-4" />
                <span>Confirm Booking • {formatPrice(grandTotal)}</span>
              </>
            )}
          </motion.button>
        </div>

        {/* Security Note */}
        <div className="mt-4 text-center">
          <p className="text-xs text-gray-500 flex items-center justify-center space-x-1">
            <CheckCircle className="h-3 w-3 text-green-500" />
            <span>Secure payment powered by Stripe</span>
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default BookingSummary;
