import { useEffect, useState } from "react";
import axios from "axios";
import { Home, FileText, Image } from "lucide-react";

function Card({ title, value, icon: Icon, loading }) {
  return (
    <div className="
      bg-white 
      p-6 
      rounded-[var(--radius-md)] 
      shadow-[var(--shadow-card)]
      hover:shadow-[var(--shadow-hover)]
      transition-all duration-300
      flex items-center justify-between
    ">
      {/* LEFT */}
      <div>
        <h3 className="text-sm text-gray-500 mb-1">{title}</h3>

        {loading ? (
          <div className="h-6 w-16 bg-gray-200 rounded animate-pulse"></div>
        ) : (
          <p className="text-2xl font-bold text-[var(--color-primary)]">
            {value}
          </p>
        )}
      </div>

      {/* ICON */}
      <div className="
        w-12 h-12 flex items-center justify-center 
        bg-[var(--color-primary-light)]/10 
        rounded-lg
      ">
        <Icon className="text-[var(--color-primary)]" size={20} />
      </div>
    </div>
  );
}

export default function DashboardHome() {
  const [counts, setCounts] = useState({
    properties: 0,
    blogs: 0,
    gallery: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        const [properties, blogs, gallery] = await Promise.all([
          axios.get("http://localhost:5000/api/properties"),
          axios.get("http://localhost:5000/api/blogs"),
          axios.get("http://localhost:5000/api/gallery"),
        ]);

        setCounts({
          properties: properties.data.length,
          blogs: blogs.data.length,
          gallery: gallery.data.length,
        });

      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchCounts();
  }, []);

  return (
    <div>
      {/* TITLE */}
      <h2 className="text-xl font-semibold mb-6">
        Dashboard Overview
      </h2>

      {/* GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        <Card
          title="Total Properties"
          value={counts.properties}
          icon={Home}
          loading={loading}
        />

        <Card
          title="Blog Posts"
          value={counts.blogs}
          icon={FileText}
          loading={loading}
        />

        <Card
          title="Gallery Images"
          value={counts.gallery}
          icon={Image}
          loading={loading}
        />

      </div>
    </div>
  );
}