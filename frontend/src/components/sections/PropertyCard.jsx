import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/autoplay";

import pro01 from "../../assets/images/gallery/pro-01.jpg";
import pro02 from "../../assets/images/gallery/pro-02.jpg";
import pro03 from "../../assets/images/gallery/pro-03.jpg";
import pro04 from "../../assets/images/gallery/pro-04.jpg";
import pro05 from "../../assets/images/gallery/pro-05.jpg";
import pro06 from "../../assets/images/gallery/pro-06.jpg";

const properties = [
  {
    id: 1,
    title: "Modern Family Villa",
    location: "Bangalore",
    price: "₹2.3 Cr",
    image: pro01,
    layoutPdf: "/layouts/layout1.pdf",
  },
  {
    id: 2,
    title: "Luxury Apartment",
    location: "Whitefield",
    price: "₹1.4 Cr",
    image: pro02,
    layoutPdf: "/layouts/layout2.pdf",
  },
  {
    id: 3,
    title: "Premium Residency",
    location: "Electronic City",
    price: "₹95 Lakh",
    image: pro03,
    layoutPdf: "/layouts/layout3.pdf",
  },
  {
    id: 4,
    title: "Skyline Towers",
    location: "Sarjapur Road",
    price: "₹1.8 Cr",
    image: pro04,
    layoutPdf: "/layouts/layout4.pdf",
  },
  {
    id: 5,
    title: "Elite Heights",
    location: "Indiranagar",
    price: "₹1.6 Cr",
    image: pro05,
    layoutPdf: "/layouts/layout5.pdf",
  },
  {
    id: 6,
    title: "Green Valley Homes",
    location: "Yelahanka",
    price: "₹80 Lakh",
    image: pro06,
    layoutPdf: "/layouts/layout6.pdf",
  },
];

export default function PropertyCard() {
  const [showForm, setShowForm] = useState(false);

  const handleDownload = (pdf) => {
    const link = document.createElement("a");
    link.href = pdf;
    link.download = "property-layout.pdf";
    link.click();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Appointment booked successfully");
    setShowForm(false);
  };

  return (
    <section className="py-12 md:py-16 bg-muted">
      <div className="container mx-auto px-4">

        {/* TITLE */}
        <div className="text-center mb-10">

          <p
            className="uppercase tracking-[0.45em] text-xs sm:text-sm mb-4"
            style={{ color: "var(--color-primary)" }}
          >
            OUR PROPERTIES
          </p>

          <h2
            className="text-3xl sm:text-4xl md:text-6xl font-bold leading-tight"
            style={{ color: "var(--color-primary)" }}
          >
            Discover Your <br />
            <span className="font-light text-secondary">Perfect Home</span>
          </h2>

          <div
            className="w-20 h-1 mx-auto mt-6 rounded"
            style={{ background: "var(--color-secondary)" }}
          />
        </div>

        {/* SWIPER SLIDER */}
        <Swiper
          modules={[Autoplay]}
          spaceBetween={20}
          loop={true}
          loopAddBlankSlides={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false
          }}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 }
          }}
        >

          {properties.map((property) => (

            <SwiperSlide key={property.id}>

              <div
                className="rounded-xl overflow-hidden bg-white flex flex-col min-h-[340px]"
                style={{ boxShadow: "var(--shadow-card)" }}
              >

                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full aspect-[16/10] object-cover"
                />

                <div className="flex gap-3 p-4">

                  <button
                    onClick={() => handleDownload(property.layoutPdf)}
                    className="flex-1 py-2 text-sm rounded-lg text-white font-medium"
                    style={{ background: "var(--color-primary)" }}
                  >
                    Download Layout
                  </button>

                  <button
                    onClick={() => setShowForm(true)}
                    className="flex-1 py-2 text-sm rounded-lg border font-medium"
                    style={{
                      borderColor: "var(--color-primary)",
                      color: "var(--color-primary)",
                    }}
                  >
                    Book Appointment
                  </button>

                </div>

                <div className="px-4 pb-5">

                  <h3 className="text-lg font-semibold">
                    {property.title}
                  </h3>

                  <p className="text-gray-500 text-sm">
                    {property.location}
                  </p>

                  <p
                    className="font-bold text-lg mt-1"
                    style={{ color: "var(--color-primary)" }}
                  >
                    {property.price}
                  </p>

                </div>

              </div>

            </SwiperSlide>

          ))}

        </Swiper>

      </div>


      {/* APPOINTMENT FORM */}
      {showForm && (

        <div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4"
          onClick={() => setShowForm(false)}
        >

          <div
            className="bg-white p-6 sm:p-8 rounded-xl w-full max-w-md"
            onClick={(e) => e.stopPropagation()}
          >

            <h2
              className="text-xl sm:text-2xl font-semibold mb-6"
              style={{ color: "var(--color-primary)" }}
            >
              Book Property Appointment
            </h2>

            <form
              onSubmit={handleSubmit}
              className="space-y-4"
            >

              <input
                type="text"
                placeholder="Full Name"
                required
                className="w-full border p-3 rounded-lg"
              />

              <input
                type="email"
                placeholder="Email Address"
                required
                className="w-full border p-3 rounded-lg"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                required
                className="w-full border p-3 rounded-lg"
              />

              <input
                type="date"
                required
                className="w-full border p-3 rounded-lg"
              />

              <textarea
                rows="3"
                placeholder="Message (optional)"
                className="w-full border p-3 rounded-lg"
              />

              <div className="flex gap-3">

                <button
                  type="submit"
                  className="flex-1 py-3 rounded-lg text-white font-medium"
                  style={{ background: "var(--color-secondary)" }}
                >
                  Submit
                </button>

                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="flex-1 py-3 border rounded-lg"
                  style={{
                    borderColor: "var(--color-primary)",
                    color: "var(--color-primary)",
                  }}
                >
                  Cancel
                </button>

              </div>

            </form>

          </div>

        </div>

      )}

    </section>
  );
}