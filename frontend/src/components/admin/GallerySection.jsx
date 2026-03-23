import { useEffect, useState } from "react";
import axios from "axios";
import { ImagePlus, Trash2, Pencil } from "lucide-react";

export default function GallerySection() {
  const [images, setImages] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [file, setFile] = useState(null);

  // ✅ FETCH
  const fetchImages = async () => {
    const res = await axios.get("http://localhost:5000/api/gallery");
    setImages(res.data);
  };

  useEffect(() => {
    fetchImages();
  }, []);

  // ✅ UPLOAD
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file || !title) return alert("Fill all fields");

    const data = new FormData();
    data.append("image", file);
    data.append("title", title);

    await axios.post("http://localhost:5000/api/gallery", data);

    setTitle("");
    setFile(null);
    setShowForm(false);
    fetchImages();
  };

  // ✅ DELETE
  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/api/gallery/${id}`);
    fetchImages();
  };

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Manage Gallery</h2>

        <button
          onClick={() => setShowForm(!showForm)}
          className="
            flex items-center gap-2
            bg-[var(--color-primary)] text-white
            px-4 py-2 rounded
          "
        >
          <ImagePlus size={18} />
          Add Gallery
        </button>
      </div>

      {/* FORM */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white p-4 rounded-xl shadow flex gap-3 items-center"
        >
          <input
            type="text"
            placeholder="Enter property name"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border p-2 rounded w-60"
          />

          <input
            type="file"
            className="cursor-pointer text-red-500 hover:text-red-600"
            onChange={(e) => setFile(e.target.files[0])}
          />

          <button
            type="submit"
            className="bg-[var(--color-secondary)] text-white px-4 py-2 rounded hover:bg-primary cursor-pointer"
          >
            Upload
          </button>
        </form>
      )}

      {/* LIST (LIKE BLOG UI) */}
      <div className="bg-white rounded-xl shadow p-4 space-y-3">

        {images.length === 0 ? (
          <p className="text-gray-500 text-center py-6">
            No gallery images yet
          </p>
        ) : (
          images.map((img) => (
            <div
              key={img._id}
              className="
                flex items-center justify-between
                border rounded-xl p-3
              "
            >
              {/* LEFT */}
              <div className="flex items-center gap-4">
                <img
                  src={img.image}
                  className="w-14 h-14 rounded object-cover"
                />

                <div>
                  <h3 className="font-semibold">{img.title}</h3>
                  <p className="text-sm text-gray-500">
                    {new Date(img.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>

              {/* ACTIONS */}
              <div className="flex gap-2">
                <button
                  onClick={() => handleDelete(img._id)}
                  className="p-2 bg-red-100 text-red-600 rounded"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))
        )}

      </div>

    </div>
  );
}