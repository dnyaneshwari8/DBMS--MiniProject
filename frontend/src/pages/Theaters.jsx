import React, { useEffect, useState } from 'react';
import axios from 'axios';
import TheaterCard from '../components/TheaterCard';

const Theaters = () => {
  const [theaters, setTheaters] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTheaters();
  }, []);

  const fetchTheaters = async () => {
    try {
      const res = await axios.get('http://localhost:9090/api/theaters');
      setTheaters(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p className="p-6">Loading theaters...</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">All Theaters</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {theaters.length > 0 ? (
          theaters.map((t) => (
            <TheaterCard key={t.id} theater={t} />
          ))
        ) : (
          <p>No theaters available</p>
        )}
      </div>
    </div>
  );
};

export default Theaters;