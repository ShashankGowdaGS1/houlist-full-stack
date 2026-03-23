import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { useRef } from "react";
import { FaStar } from "react-icons/fa";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";

import "swiper/css";

import imgMain from "../../assets/images/resource/testimonial-01.png";
import imgSmall from "../../assets/images/resource/testimonial-05.png";

export default function TestimonialSection() {

  const swiperRef = useRef(null);

  const testimonials = [
    {
      text: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, consectetur.",
      name: "Kinaiya Leslie",
      role: "Ex CEO",
    },
    {
      text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus minus recusandae exercitationem ipsum rem aperiam.",
      name: "Jonathan Smith",
      role: "CEO",
    },
  ];

  return (
    <section className="py-15 bg-white">

      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">

        {/* LEFT CONTENT */}
        <div className="max-w-[520px] space-y-8">

          <p className="tracking-[6px] uppercase text-primary">
            Our Testimonial
          </p>

          <h2 className="text-5xl font-bold text-primary leading-tight">
            What Our Client <span className="font-light text-secondary">Says</span>
          </h2>

          {/* SWIPER */}
          <Swiper
            modules={[Autoplay]}
            loop={true}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            onSwiper={(swiper) => (swiperRef.current = swiper)}
          >

            {testimonials.map((item, index) => (

              <SwiperSlide key={index}>

                <div className="space-y-6">

                  {/* quote icon */}
                  <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center text-white text-4xl font-serif">
                    "
                  </div>

                  {/* stars */}
                  <div className="flex gap-2 text-orange-400">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} />
                    ))}
                  </div>

                  {/* text */}
                  <p className="text-lg text-primary/80 leading-relaxed">
                    {item.text}
                  </p>

                  {/* author */}
                  <div>

                    <h4 className="text-xl font-semibold text-primary">
                      {item.name}
                    </h4>

                    <p className="text-orange-500">
                      {item.role}
                    </p>

                  </div>

                </div>

              </SwiperSlide>

            ))}

          </Swiper>


          {/* CUSTOM NAV BUTTONS */}
          <div className="flex gap-2">

            <button
              onClick={() => swiperRef.current.slidePrev()}
              className="w-12 h-12 bg-white shadow-md flex items-center justify-center text-orange-500 hover:bg-orange-500 hover:text-white transition"
            >
              <FiArrowLeft />
            </button>

            <button
              onClick={() => swiperRef.current.slideNext()}
              className="w-12 h-12 bg-white shadow-md flex items-center justify-center text-orange-500 hover:bg-orange-500 hover:text-white transition"
            >
              <FiArrowRight />
            </button>

          </div>

        </div>


        {/* RIGHT IMAGES */}
        <div className="relative flex justify-center">

          {/* big building image */}
          <img
            src={imgMain}
            alt="testimonial"
            className="w-[520px] h-[640px] object-cover"
          />

          {/* overlapping interior image */}
          <img
            src={imgSmall}
            alt="interior"
            className="absolute left-[-60px] top-[220px] w-[300px] border-[10px] border-white rounded-2xl shadow-xl"
          />

        </div>

      </div>

    </section>
  );
}