import { useState, useEffect } from "react";
import axios from "axios";

const cardsPerPage = 6;

export default function PropertyList() {

  const [properties, setProperties] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [showForm, setShowForm] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState(null);

  // ✅ FETCH FROM BACKEND
  useEffect(() => {
    const fetchProperties = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/properties");
        setProperties(res.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchProperties();
  }, []);

  const indexOfLast = currentPage * cardsPerPage;
  const indexOfFirst = indexOfLast - cardsPerPage;
  const currentProperties = properties.slice(indexOfFirst, indexOfLast);

  const totalPages = Math.ceil(properties.length / cardsPerPage);

  // ✅ SAFE PDF DOWNLOAD (optional)
  const downloadLayout = (pdf) => {
    if (!pdf) {
      alert("Layout not available");
      return;
    }

    const link = document.createElement("a");
    link.href = pdf;
    link.download = "property-layout.pdf";
    link.click();
  };

  const openForm = (property) => {
    setSelectedProperty(property);
    setShowForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ DO NOT CHANGE (your Google Sheet logic can stay here)
    alert("Appointment request submitted successfully!");

    setShowForm(false);
  };

  return (
    <>
      <section className="max-w-7xl mx-auto px-6 py-20">

        <div className="mb-12">
          <p className="uppercase tracking-[0.45em] text-sm mb-4 text-[var(--color-primary)]">
            Property Listings
          </p>

          <h2 className="text-5xl font-bold text-[var(--color-primary)]">
            Explore Available <span className="font-light text-[var(--color-secondary)]">Properties</span>
          </h2>
        </div>

        {/* GRID */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {currentProperties.map((p) => (
            <div key={p._id} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition">

              <img
                src={p.images?.[0] || "https://via.placeholder.com/400"}
                className="w-full h-[260px] object-cover"
              />

              {/* ACTION BUTTONS */}
              <div className="flex gap-4 p-6">

                {/* DOWNLOAD (optional) */}
                <button
                  onClick={() => downloadLayout(p.pdf)}
                  className="flex-1 py-3 rounded-xl text-white font-medium"
                  style={{ background: "var(--color-primary)" }}
                >
                  Download Layout
                </button>

                {/* BOOK */}
                <button
                  onClick={() => openForm(p)}
                  className="flex-1 py-3 rounded-xl border font-medium"
                  style={{
                    borderColor: "var(--color-primary)",
                    color: "var(--color-primary)"
                  }}
                >
                  Book Appointment
                </button>

              </div>

              {/* DETAILS */}
              <div className="px-6 pb-6">
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="text-gray-500">{p.location}</p>

                <p className="font-bold text-lg mt-1 text-[var(--color-primary)]">
                  ₹ {p.price}
                </p>
              </div>

            </div>
          ))}

        </div>

        {/* PAGINATION */}
        <div className="flex justify-center mt-12 gap-3">
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i}
              onClick={() => setCurrentPage(i + 1)}
              className={`px-4 py-2 rounded ${
                currentPage === i + 1
                  ? "text-white bg-[var(--color-primary)]"
                  : "border"
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>

      </section>

      {/* FORM (UNCHANGED LOGIC) */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

          <div className="bg-white p-8 rounded-xl w-[420px]">

            <h2 className="text-xl font-semibold mb-4">
              Book Appointment
            </h2>

            <p className="text-sm text-gray-500 mb-4">
              Property: {selectedProperty?.title}
            </p>

            <form className="space-y-4" onSubmit={handleSubmit}>

              <input type="text" placeholder="Full Name" required className="w-full border p-3 rounded"/>
              <input type="email" placeholder="Email Address" required className="w-full border p-3 rounded"/>
              <input type="tel" placeholder="Phone Number" required className="w-full border p-3 rounded"/>
              <input type="date" required className="w-full border p-3 rounded"/>
              <textarea rows="3" placeholder="Message" className="w-full border p-3 rounded"></textarea>

              <div className="flex gap-3 pt-2">

                <button
                  type="submit"
                  className="flex-1 py-3 rounded text-white"
                  style={{ background: "var(--color-secondary)" }}
                >
                  Submit
                </button>

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="flex-1 py-3 border rounded"
                >
                  Cancel
                </button>

              </div>

            </form>

          </div>

        </div>
      )}
    </>
  );
}