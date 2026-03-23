import { useState, useEffect } from "react";

import service01 from "../../assets/images/resource/service-01.png";
import service02 from "../../assets/images/resource/service-02.png";
import service03 from "../../assets/images/resource/service-03.png";

import service04 from "../../assets/images/resource/service-04.png";
import service05 from "../../assets/images/resource/service-05.png";
import service06 from "../../assets/images/resource/service-06.png";

import { FaBed, FaBath, FaCar } from "react-icons/fa";
import { MdOutlineSquareFoot } from "react-icons/md";

import { PiHouseLine } from "react-icons/pi";
import { LuBuilding2 } from "react-icons/lu";
import { HiOutlineHomeModern } from "react-icons/hi2";

const sliderImages = [service01, service02, service03];

const data = [
  {
    title: "The New Studio",
    description:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.",
    description2:
      "Rotam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.",
  },
  {
    title: "The New Penthouse",
    description:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.",
    description2:
      "Rotam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.",
  },
  {
    title: "Deluxe Portion Nice",
    description:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.",
    description2:
      "Rotam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.",
  },
];

const tabs = [
  { title: "The Studio", icon: <PiHouseLine /> },
  { title: "Penthouse", icon: <LuBuilding2 /> },
  { title: "Deluxe Portion", icon: <HiOutlineHomeModern /> },
];

const ServicesSection = () => {
  const [active, setActive] = useState(0);
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSlide((prev) => (prev + 1) % sliderImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-15 md:py-24 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">

          <div className="text-center lg:text-left">
            <p className="tracking-[0.35em] text-primary uppercase mb-4 text-sm">
              What are you looking
            </p>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-primary leading-tight">
              Providing the Best
              <br />
              <span className="font-medium">Real Estate Services</span>
            </h2>

            <div className="w-32 md:w-40 h-1 bg-secondary mt-6 rounded-full mx-auto lg:mx-0"></div>
          </div>

          {/* TABS */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center lg:justify-items-end">

            {tabs.map((item, i) => (
              <div
                key={i}
                onClick={() => setActive(i)}
                className={`relative cursor-pointer w-full max-w-[200px] py-8 md:py-10 rounded-xl text-center overflow-hidden group transition-all duration-500 hover:-translate-y-1
                ${active === i ? "bg-primary text-white" : "bg-[#FFF5F5] text-primary"}`}
              >

                {/* Hover animation */}
                <span className="absolute inset-0 bg-primary translate-y-[-100%] group-hover:translate-y-0 transition-transform duration-500"></span>

                <div className="relative z-10 flex flex-col items-center gap-3">

                  <div
                    className={`text-3xl md:text-4xl transition-colors duration-500
                    ${active === i ? "text-white" : "text-primary group-hover:text-white"}`}
                  >
                    {item.icon}
                  </div>

                  <p
                    className={`font-semibold text-sm md:text-base transition-colors duration-500
                    ${active === i ? "text-white" : "text-primary group-hover:text-white"}`}
                  >
                    {item.title}
                  </p>

                </div>

              </div>
            ))}

          </div>
        </div>

        {/* CONTENT */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* LEFT SIDE */}
          <div className="bg-[#f7f7f7] p-8 md:p-12 lg:p-14 rounded-[30px]">

            <h3 className="text-2xl md:text-3xl font-bold text-primary mb-6">
              {data[active].title}
            </h3>

            <p className="text-gray-600 mb-6 leading-relaxed text-sm md:text-base">
              {data[active].description}
            </p>

            <p className="text-gray-600 mb-10 md:mb-12 leading-relaxed text-sm md:text-base">
              {data[active].description2}
            </p>

            {/* PROPERTY FEATURES */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">

              {[FaBed, FaBath, FaCar, MdOutlineSquareFoot].map((Icon, i) => (
                <div key={i} className="group cursor-pointer">

                  <div className="relative w-16 h-16 md:w-20 md:h-20 mx-auto flex items-center justify-center bg-[#fff5f5] rounded-full border-4 border-white overflow-hidden">

                    <span className="absolute inset-0 bg-secondary scale-0 group-hover:scale-100 transition-transform duration-300 rounded-full"></span>

                    <Icon className="relative text-lg md:text-xl text-primary group-hover:text-white transition" />

                  </div>

                  <p className="mt-3 font-semibold text-primary text-sm md:text-base">
                    {["150 Sq. Ft", "30 Sq. Ft", "2800 Sq. Ft", "650 Sq. Ft"][i]}
                  </p>

                </div>
              ))}

            </div>
          </div>

          {/* RIGHT SIDE IMAGE */}
          <div className="relative rounded-[30px] overflow-hidden h-[360px] md:h-[420px] lg:h-[520px]">

            <img
              src={sliderImages[slide]}
              alt="service"
              className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
            />

            {/* Thumbnails */}
            <div className="absolute bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 lg:left-10 lg:translate-x-0 flex gap-3 md:gap-6">

              {[service04, service05, service06].map((img, i) => (
                <img
                  key={i}
                  src={img}
                  className="w-20 h-16 md:w-28 md:h-20 lg:w-32 lg:h-24 object-cover rounded-xl border-[5px] border-white shadow-lg"
                />
              ))}

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default ServicesSection;