import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const TheaterDetails = () => {
  const { id } = useParams();
  const [theater, setTheater] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:9090/api/theaters/${id}`)
      .then(res => setTheater(res.data))
      .catch(err => console.error(err));
  }, [id]);

  if (!theater) return <p className="p-6">Loading...</p>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">{theater.name}</h1>
      <p className="mt-2">{theater.location}</p>
      <p className="mt-2">City: {theater.city?.name}</p>
    </div>
  );
};

export default TheaterDetails;