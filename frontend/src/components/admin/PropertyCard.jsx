import { FaBed, FaBath } from "react-icons/fa";
import { Pencil, Trash2, MapPin } from "lucide-react";

export default function PropertyCard({ property, onDelete, onEdit }) {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition duration-300 group">
      
      {/* IMAGE */}
      <div className="relative">
        <img
          src={property.images?.[0] || "https://via.placeholder.com/400"}
          className="h-52 w-full object-cover group-hover:scale-105 transition duration-300"
        />

        {/* PRICE BADGE */}
        <div className="absolute bottom-3 left-3 bg-[var(--color-primary)] text-white px-3 py-1 rounded-lg text-sm font-semibold shadow">
          ₹ {property.price}
        </div>
      </div>

      {/* CONTENT */}
      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-800">
          {property.title}
        </h2>

        <div className="flex items-center text-gray-500 text-sm mt-1">
          <MapPin size={14} className="mr-1" />
          {property.location}
        </div>

        {/* FEATURES */}
        <div className="flex gap-6 text-sm mt-3 text-gray-600">
          <span className="flex items-center gap-1">
            <FaBed /> {property.beds}
          </span>
          <span className="flex items-center gap-1">
            <FaBath /> {property.baths}
          </span>
        </div>

        {/* ACTION BUTTONS */}
        <div className="flex gap-3 mt-4">
          
          {/* EDIT */}
          <button
            onClick={() => onEdit(property)}
            className="flex items-center gap-1 px-3 py-2 rounded-lg bg-[var(--color-secondary)] text-white hover:opacity-90 transition"
          >
            <Pencil size={16} />
            Edit
          </button>

          {/* DELETE */}
          <button
            onClick={() => onDelete(property._id)}
            className="flex items-center gap-1 px-3 py-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 transition"
          >
            <Trash2 size={16} />
            Delete
          </button>

        </div>
      </div>
    </div>
  );
}