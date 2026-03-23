import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AddProperty({ onSuccess, editData }) {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    price: "",
    location: "",
    beds: "",
    baths: "",
    sqft: "",
  });

  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (editData) {
      setForm({
        title: editData.title || "",
        price: editData.price || "",
        location: editData.location || "",
        beds: editData.beds || "",
        baths: editData.baths || "",
        sqft: editData.sqft || "",
      });
    }
  }, [editData]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setImages(e.target.files);
  };

  const resetForm = () => {
    setForm({
      title: "",
      price: "",
      location: "",
      beds: "",
      baths: "",
      sqft: "",
    });
    setImages([]);
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    setLoading(true);
    setMessage("");

    const data = new FormData();

    Object.keys(form).forEach((key) => {
      data.append(key, form[key]);
    });

    for (let i = 0; i < images.length; i++) {
      data.append("images", images[i]);
    }

    if (editData) {
      // ✅ UPDATE
      await axios.put(
        `http://localhost:5000/api/properties/${editData._id}`,
        data
      );
      setMessage("✅ Property updated!");
    } else {
      // ✅ CREATE
      await axios.post(
        "http://localhost:5000/api/properties",
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );
      setMessage("✅ Property added!");
    }

    resetForm();
    if (onSuccess) onSuccess();

  } catch (error) {
    console.error(error);
    setMessage("❌ Operation failed");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-lg">
      
      {/* TITLE */}
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        {editData ? "Edit Property" : "Add Property"}
      </h2>

      {message && (
        <p className="mb-4 text-sm font-medium text-center">
          {message}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* INPUT GROUP */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          <input
            name="title"
            placeholder="Property Title"
            value={form.title}
            onChange={handleChange}
            className="input-style"
            required
          />

          <input
            name="price"
            placeholder="Price"
            type="number"
            value={form.price}
            onChange={handleChange}
            className="input-style"
            required
          />

          <input
            name="location"
            placeholder="Location"
            value={form.location}
            onChange={handleChange}
            className="input-style"
            required
          />

          <input
            name="sqft"
            placeholder="Sqft"
            type="number"
            value={form.sqft}
            onChange={handleChange}
            className="input-style"
          />

          <input
            name="beds"
            placeholder="Beds"
            type="number"
            value={form.beds}
            onChange={handleChange}
            className="input-style"
          />

          <input
            name="baths"
            placeholder="Baths"
            type="number"
            value={form.baths}
            onChange={handleChange}
            className="input-style"
          />
        </div>

        {/* FILE INPUT */}
        <div>
          <label className="text-sm text-gray-600 block mb-1">
            Upload Images
          </label>
          <input
            type="file"
            name="images"
            multiple
            onChange={handleImageChange}
            className="w-full border p-2 rounded-lg"
            required={!editData}
          />
        </div>

        {/* BUTTON */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-lg text-white font-semibold transition bg-[var(--color-primary)] hover:opacity-90"
        >
          {loading
            ? "Saving..."
            : editData
            ? "Update Property"
            : "Add Property"}
        </button>

      </form>
    </div>
  );
}