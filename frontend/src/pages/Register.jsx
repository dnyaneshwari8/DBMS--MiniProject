import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    location: '',
    phone: '',
    profilePhoto: '',
    role: 'USER' // ✅ matches DB
  });

  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // ✅ Confirm password validation
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);

    try {
      // ✅ Send only required fields to backend
      const payload = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        location: formData.location,
        phone: formData.phone,
        profilePhoto: formData.profilePhoto,
        role: formData.role
      };

      const response = await axios.post(
        'http://localhost:9090/api/auth/register',
        payload
      );

      console.log("REGISTER SUCCESS:", response.data);

      alert('Registration successful! Please login.');

      // ✅ Redirect to login
      navigate('/login');

    } catch (err) {
      console.error("REGISTER ERROR:", err);

      if (err.response) {
        // backend returned error
        setError(err.response.data || 'Registration failed');
      } else if (err.request) {
        // no response from server
        setError('Cannot connect to backend');
      } else {
        setError('Something went wrong');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white p-6 rounded shadow w-full max-w-md">

        <h2 className="text-2xl font-bold mb-4 text-center">
          Register
        </h2>

        {error && (
          <p className="text-red-500 mb-3 text-center">{error}</p>
        )}

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Name"
            onChange={handleChange}
            required
            className="w-full mb-2 p-2 border rounded"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            onChange={handleChange}
            required
            className="w-full mb-2 p-2 border rounded"
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            onChange={handleChange}
            required
            className="w-full mb-2 p-2 border rounded"
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            onChange={handleChange}
            required
            className="w-full mb-2 p-2 border rounded"
          />

          <input
            type="text"
            name="location"
            placeholder="Location"
            onChange={handleChange}
            className="w-full mb-2 p-2 border rounded"
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone"
            onChange={handleChange}
            className="w-full mb-2 p-2 border rounded"
          />

          <input
            type="text"
            name="profilePhoto"
            placeholder="Profile Photo URL"
            onChange={handleChange}
            className="w-full mb-2 p-2 border rounded"
          />

          {/* ✅ ONLY USER & OWNER */}
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="w-full mb-3 p-2 border rounded"
          >
            <option value="USER">User</option>
            <option value="OWNER">Owner</option>
          </select>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-500 text-white py-2 rounded"
          >
            {loading ? 'Registering...' : 'Register'}
          </button>

        </form>

        <p className="mt-3 text-center">
          Already have an account?{' '}
          <Link to="/login" className="text-blue-500">
            Login
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Register;