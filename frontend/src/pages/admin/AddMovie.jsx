import React, { useState } from "react";
import { moviesAPI } from "../../services/api";
import { useToast } from "../../components/Toast";

const AddMovie = ({ onSuccess }) => {
  const { success, error } = useToast();

  const [formData, setFormData] = useState({
    title: "",
    genre: "",
    duration: "",
    language: "",
    releaseDate: "",
    poster: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Submit movie
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const payload = {
        title: formData.title,
        genre: formData.genre,
        language: formData.language,
        description: formData.description,
        poster: formData.poster,

        duration: formData.duration
          ? parseInt(formData.duration)
          : null,

        releaseDate: formData.releaseDate || null,
      };

      const response = await moviesAPI.create(payload);

      success("Movie added successfully!");

      // reset form
      setFormData({
        title: "",
        genre: "",
        duration: "",
        language: "",
        releaseDate: "",
        poster: "",
        description: "",
      });

      // refresh parent list
      if (onSuccess) onSuccess();

    } catch (err) {
      console.error("Add movie error:", err);

      const msg =
        err?.response?.data?.message ||
        "Failed to add movie";

      error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-6">
      <h2 className="text-xl font-semibold mb-4">Add Movie</h2>

      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">

        <input
          name="title"
          placeholder="Movie Title"
          value={formData.title}
          onChange={handleChange}
          required
          className="border p-2 rounded"
        />

        <input
          name="genre"
          placeholder="Genre"
          value={formData.genre}
          onChange={handleChange}
          required
          className="border p-2 rounded"
        />

        <input
          name="duration"
          type="number"
          placeholder="Duration (minutes)"
          value={formData.duration}
          onChange={handleChange}
          required
          className="border p-2 rounded"
        />

        <input
          name="language"
          placeholder="Language"
          value={formData.language}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          name="releaseDate"
          type="date"
          value={formData.releaseDate}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          name="poster"
          placeholder="Poster URL"
          value={formData.poster}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          className="border p-2 rounded col-span-2"
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white p-2 rounded col-span-2 hover:bg-blue-700"
        >
          {loading ? "Adding Movie..." : "Add Movie"}
        </button>

      </form>
    </div>
  );
};

export default AddMovie;