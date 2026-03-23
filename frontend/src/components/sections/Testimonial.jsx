import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

import shape from "../../assets/images/shape/shape-04.png";

import t1 from "../../assets/images/news/author-01.png";
import t2 from "../../assets/images/news/author-02.png";
import t3 from "../../assets/images/news/author-03.png";

const testimonials = [
  {
    img: t1,
    name: "Theresa Webb",
    role: "Property Investor",
    text: "Houlist helped me find the perfect investment property in a prime location. Their team made the entire process smooth and stress-free.",
  },
  {
    img: t2,
    name: "Devon Lane",
    role: "Home Buyer",
    text: "The experience was outstanding from start to finish. The properties were well curated and the agents were extremely supportive.",
  },
  {
    img: t3,
    name: "Leslie Alexander",
    role: "Real Estate Consultant",
    text: "Working with Houlist has been an excellent experience. Their platform simplifies property discovery and connects clients with great opportunities.",
  },
  {
    img: t1,
    name: "Theresa Webb",
    role: "Property Investor",
    text: "Their expertise and market knowledge helped me make confident decisions when investing in real estate.",
  },
  {
    img: t2,
    name: "Devon Lane",
    role: "Home Buyer",
    text: "The team guided us through every step and helped us find our dream home quickly.",
  },
  {
    img: t3,
    name: "Leslie Alexander",
    role: "Real Estate Consultant",
    text: "Houlist brings a fresh and modern approach to property discovery.",
  },
];

export default function Testimonial() {

  return (
    <section className="relative py-15 pb-40 bg-primary overflow-hidden">

      {/* background shape */}
      <img
        src={shape}
        alt=""
        className="absolute right-0 bottom-0 pointer-events-none opacity-40"
      />

      <div className="max-w-7xl mx-auto px-6">

        {/* heading */}
        <div className="text-center">

          <p className="uppercase tracking-[0.4em] text-white/80 text-sm mb-4">
            Client Feedback
          </p>

          <h2 className="text-5xl font-bold text-white">
            What Our Clients <span className="font-light text-secondary">Say</span>
          </h2>

          <div className="w-24 h-1 bg-secondary mx-auto mt-6 rounded-full"></div>

        </div>


        {/* slider */}
        <div className="testimonial-slider">

          <Swiper
            modules={[Autoplay]}
            centeredSlides={true}
            loop={true}
            autoplay={{
              delay: 3500,
              disableOnInteraction: false
            }}
            speed={600}
            spaceBetween={0}

            breakpoints={{
              0: { slidesPerView: 1, centeredSlides: false },
              768: { slidesPerView: 2, centeredSlides: false },
              1024: { slidesPerView: 3, centeredSlides: true }
            }}
          >

            {testimonials.map((item, i) => (

              <SwiperSlide key={i}>

                <div className="px-5 pt-24">

                  <div className="testimonial-card bg-white/10 backdrop-blur-sm border border-white/20 text-center text-white p-10 rounded-xl h-[320px] flex flex-col justify-center items-center transition-all duration-300">

                    {/* avatar */}
                    <div className="w-[70px] h-[70px] mb-6 rounded-full border-4 border-secondary overflow-hidden flex-shrink-0">

                      <img
                        src={item.img}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />

                    </div>

                    {/* text */}
                    <p className="text-white/90 leading-relaxed mb-6 text-center">
                      “{item.text}”
                    </p>

                    {/* name */}
                    <h4 className="text-xl font-semibold">
                      {item.name}
                    </h4>

                    <p className="text-secondary font-semibold text-sm">
                      {item.role}
                    </p>

                  </div>

                </div>

              </SwiperSlide>

            ))}

          </Swiper>

        </div>

      </div>

    </section>
  );
}