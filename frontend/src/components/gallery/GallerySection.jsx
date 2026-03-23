import { useEffect, useState } from "react";
import axios from "axios";

export default function GallerySection() {

  const [galleryItems, setGalleryItems] = useState([]);
  const [loaded, setLoaded] = useState({});
  const [loading, setLoading] = useState(true);

  // ✅ FETCH FROM BACKEND
  useEffect(() => {
    const fetchGallery = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/gallery");
        setGalleryItems(res.data);
      } catch (error) {
        console.error("Gallery fetch error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchGallery();
  }, []);

  const handleLoad = (index) => {
    setLoaded((prev) => ({ ...prev, [index]: true }));
  };

  return (
    <section className="py-15 bg-muted">

      <div className="max-w-7xl mx-auto px-6">

        {/* TITLE */}
        <div className="text-center mb-16">

          <p
            className="uppercase tracking-[0.45em] text-sm mb-4"
            style={{ color: "var(--color-primary)" }}
          >
            Property Gallery
          </p>

          <h2
            className="text-5xl md:text-6xl font-bold leading-tight"
            style={{ color: "var(--color-primary)" }}
          >
            Explore Our <br />
            <span className="font-light text-secondary">
              Featured Spaces
            </span>
          </h2>

          <div
            className="w-20 h-1 mx-auto mt-6 rounded"
            style={{ background: "var(--color-secondary)" }}
          />
        </div>

        {/* LOADING STATE */}
        {loading ? (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="h-[280px] bg-gray-200 animate-pulse rounded-xl"
              />
            ))}
          </div>
        ) : (

          /* GRID */
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

            {galleryItems.map((item, i) => (

              <div
                key={item._id}
                className="relative rounded-xl overflow-hidden group hover:-translate-y-3 transition-all duration-500"
                style={{ boxShadow: "var(--shadow-card)" }}
              >

                {/* Skeleton Loader */}
                {!loaded[i] && (
                  <div className="absolute inset-0 bg-gray-200 animate-pulse"></div>
                )}

                {/* IMAGE */}
                <img
                  src={item.image}   // ✅ FROM BACKEND (Cloudinary URL)
                  alt={item.title}
                  loading={i < 4 ? "eager" : "lazy"}
                  onLoad={() => handleLoad(i)}
                  className={`w-full h-[280px] object-cover transition duration-700 group-hover:scale-110
                  ${loaded[i] ? "opacity-100" : "opacity-0"}`}
                />

                {/* OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

                {/* CONTENT */}
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <h3 className="text-lg font-semibold">
                    {item.title || "Property"}
                  </h3>
                </div>

              </div>

            ))}

          </div>
        )}

      </div>

    </section>
  );
}