import sell01 from "../../assets/images/resource/sell-01.png";
import sell02 from "../../assets/images/resource/sell-02.png";
import sell03 from "../../assets/images/resource/sell-03.png";

import { FiCheck } from "react-icons/fi";

const HomeAbout = () => {
  return (
    <section className="py-15 px-6 lg:px-12 bg-white">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT CONTENT */}
        <div>

          <p className="tracking-[0.35em] uppercase text-sm mb-3">
            About Us
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-[#0b4a78] leading-tight">
            Your Trusted <br />
            <span className="font-light text-secondary">Real Estate Partner</span>
          </h2>

          <div className="w-24 h-1 bg-orange-400 mt-6 mb-8 rounded-full"></div>

          <p className="text-gray-600 leading-relaxed mb-8 text-lg">
            We help buyers, sellers, and investors discover the perfect
            properties. With deep market expertise and a client-first approach,
            we make real estate transactions smooth, transparent, and rewarding.
            Our goal is to connect you with the property that truly feels like
            home.
          </p>

          {/* FEATURES */}
          <div className="space-y-4 text-[#0b4a78] font-medium">

            <div className="flex items-center gap-3">
              <span className="w-8 h-8 flex items-center justify-center rounded-full bg-secondary text-white">
                <FiCheck />
              </span>
              Trusted by thousands of happy homeowners
            </div>

            <div className="flex items-center gap-3">
              <span className="w-8 h-8 flex items-center justify-center rounded-full bg-secondary text-white">
                <FiCheck />
              </span>
              Premium property listings in top locations
            </div>

            <div className="flex items-center gap-3">
              <span className="w-8 h-8 flex items-center justify-center rounded-full bg-secondary text-white">
                <FiCheck />
              </span>
              Expert agents guiding every step
            </div>

            <div className="flex items-center gap-3">
              <span className="w-8 h-8 flex items-center justify-center rounded-full bg-secondary text-white">
                <FiCheck />
              </span>
              Secure and transparent transactions
            </div>

          </div>
        </div>

        {/* RIGHT IMAGES */}
        <div className="relative">

          {/* main image */}
          <div className="overflow-hidden rounded-xl shadow-lg group">
            <img
              src={sell01}
              alt="property"
              className="w-full h-[420px] object-cover transition-transform duration-500 group-hover:scale-110"
            />
          </div>

          {/* small images */}
          <div className="absolute -bottom-10 left-10 grid grid-cols-2 gap-4 w-[70%]">

            <div className="overflow-hidden rounded-lg shadow-md group">
              <img
                src={sell02}
                alt="bedroom"
                className="w-full h-40 object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>

            <div className="overflow-hidden rounded-lg shadow-md group">
              <img
                src={sell03}
                alt="bathroom"
                className="w-full h-40 object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default HomeAbout;