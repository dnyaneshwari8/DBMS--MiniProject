import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Star, Phone } from 'lucide-react';

const TheaterCard = ({ theater }) => {
  const { id, name, location, city } = theater;

  return (
    <div className="bg-white shadow-md rounded-lg p-4">
      
      <h2 className="text-xl font-bold">{name}</h2>

      <div className="flex items-center text-gray-600 mt-2">
        <MapPin className="h-4 w-4 mr-2" />
        <span>{location || city?.name}</span>
      </div>

      {/* Optional (only if backend gives it) */}
      {theater.phone && (
        <div className="flex items-center mt-2">
          <Phone className="h-4 w-4 mr-2" />
          <span>{theater.phone}</span>
        </div>
      )}

      {theater.rating && (
        <div className="flex items-center mt-2">
          <Star className="h-4 w-4 text-yellow-400" />
          <span className="ml-1">{theater.rating}</span>
        </div>
      )}

      <Link
        to={`/theaters/${id}`}
        className="block mt-4 text-center bg-blue-500 text-white py-2 rounded"
      >
        View Details
      </Link>
    </div>
  );
};

export default TheaterCard;