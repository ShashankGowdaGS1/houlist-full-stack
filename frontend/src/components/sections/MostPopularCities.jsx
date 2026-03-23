import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { MapPin } from "lucide-react";
import { Link } from "react-router-dom";

import "swiper/css";

import citie01 from "../../assets/images/resource/citie-01.png";
import citie02 from "../../assets/images/resource/citie-02.png";
import citie03 from "../../assets/images/resource/citie-03.png";
import citie04 from "../../assets/images/resource/citie-04.png";

const cities = [
  { img: citie01, name: "Bangalore", properties: 520 },
  { img: citie02, name: "Whitefield", properties: 210 },
  { img: citie03, name: "Electronic City", properties: 180 },
  { img: citie04, name: "Sarjapur Road", properties: 150 },
  { img: citie01, name: "Hebbal", properties: 120 },
  { img: citie02, name: "Yelahanka", properties: 95 },
];

export default function MostPopularCities() {

  return (
    <section className="py-15 bg-muted relative overflow-hidden">

      {/* TITLE */}
      <div className="text-center">

        <p
          className="uppercase tracking-[0.45em] text-sm mb-4"
          style={{ color: "var(--color-primary)" }}
        >
          Explore Locations
        </p>

        <h2
          className="text-5xl md:text-6xl font-bold leading-tight"
          style={{ color: "var(--color-primary)" }}
        >
          Popular Areas in <span className="font-light text-secondary">Karnataka</span>
        </h2>

        <div
          className="w-20 h-1 mx-auto mt-6 rounded"
          style={{ background: "var(--color-secondary)" }}
        />

      </div>


      {/* SWIPER */}
      <div className="max-w-7xl mx-auto px-6 mt-12">

        <Swiper
          modules={[Autoplay]}
          spaceBetween={25}
          loop={true}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false
          }}

          breakpoints={{
            0: { slidesPerView: 1 },
            500: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1200: { slidesPerView: 4 }
          }}
        >

          {cities.map((city, index) => (

            <SwiperSlide key={index} className="pt-6">

              <div
                className="relative rounded-xl overflow-hidden transition-all duration-500 hover:-translate-y-6"
                style={{ boxShadow: "var(--shadow-card)" }}
              >

                {/* IMAGE */}
                <img
                  src={city.img}
                  alt={city.name}
                  className="w-full h-[320px] object-cover transition duration-700 hover:scale-110"
                />

                {/* GRADIENT */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>

                {/* PROPERTY COUNT */}
                <div
                  className="absolute top-4 left-4 text-white text-sm px-3 py-1 rounded-full"
                  style={{ background: "var(--color-secondary)" }}
                >
                  {city.properties}+ Properties
                </div>

                {/* CONTENT */}
                <div className="absolute bottom-6 left-6 right-6 text-white">

                  <div className="flex items-center gap-2 mb-2">
                    <MapPin size={18} />
                    <span className="text-sm opacity-90">
                      Karnataka
                    </span>
                  </div>

                  <h3 className="text-2xl font-semibold mb-3">
                    {city.name}
                  </h3>

                  <Link
                    to="/property"
                    className="text-sm font-medium hover:underline"
                    style={{ color: "var(--color-secondary)" }}
                  >
                    Explore Properties →
                  </Link>

                </div>

              </div>

            </SwiperSlide>

          ))}

        </Swiper>

      </div>

    </section>
  );
}