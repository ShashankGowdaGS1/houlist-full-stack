import { useEffect, useState } from "react";
import axios from "axios";
import { Trash2, Pencil, X } from "lucide-react";
import AddProperty from "./AddProperty";

export default function PropertiesSection() {
  const [properties, setProperties] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editData, setEditData] = useState(null);

  const fetchProperties = async () => {
    const res = await axios.get("http://localhost:5000/api/properties");
    setProperties(res.data);
  };

  useEffect(() => {
    fetchProperties();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this property?")) return;
    await axios.delete(`http://localhost:5000/api/properties/${id}`);
    fetchProperties();
  };

  const openAdd = () => {
    setEditData(null);
    setShowForm(true);
  };

  const openEdit = (property) => {
    setEditData(property);
    setShowForm(true);
  };

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Manage Properties</h2>

        <button
          onClick={openAdd}
          className="bg-[var(--color-primary)] text-white px-4 py-2 rounded-lg"
        >
          Add Property
        </button>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">

        {properties.map((p) => (
          <div
            key={p._id}
            className="flex items-center justify-between px-4 py-3 hover:bg-gray-50"
          >
            <div className="flex items-center gap-4">
              <img
                src={p.images?.[0]}
                className="w-20 h-16 rounded-lg object-cover"
              />

              <div>
                <h3 className="font-semibold">{p.title}</h3>
                <p className="text-sm text-gray-500">{p.location}</p>
              </div>
            </div>

            <div className="hidden md:flex gap-6 text-sm text-gray-600">
              <span>₹ {p.price}</span>
              <span>{p.beds} Beds</span>
              <span>{p.baths} Baths</span>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => openEdit(p)}
                className="p-2 text-blue-500 hover:bg-blue-50 rounded"
              >
                <Pencil size={18} />
              </button>

              <button
                onClick={() => handleDelete(p._id)}
                className="p-2 text-red-500 hover:bg-red-50 rounded"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>
        ))}

      </div>

      {/* MODAL */}
      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

          <div className="bg-white rounded-2xl w-[600px] p-6 relative">

            <button
              onClick={() => setShowForm(false)}
              className="absolute top-4 right-4 text-gray-500"
            >
              <X />
            </button>

            <AddProperty
              editData={editData}
              onSuccess={() => {
                setShowForm(false);
                fetchProperties();
              }}
            />
          </div>

        </div>
      )}

    </div>
  );
}