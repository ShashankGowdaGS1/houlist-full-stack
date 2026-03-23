import { Link } from "react-router-dom";
import { FiHome } from "react-icons/fi";
import pageTitle from "../../assets/images/resource/page-title.png";

const Hero = ({ title = "Page", breadcrumb = "Page" }) => {
  return (
    <section className="px-6 pt-30 lg:px-12 mt-6">
      <div className="relative rounded-t-[40px] overflow-hidden h-[380px] md:h-[420px] flex items-center justify-center">

        {/* Background Image */}
        <img
          src={pageTitle}
          alt="page-bg"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Blue Overlay */}
        <div className="absolute inset-0 bg-[#0b4a78]/90"></div>

        {/* Content */}
        <div className="relative text-center text-white">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            {title}
          </h1>

          <div className="flex items-center justify-center gap-3 text-sm md:text-base">
            <Link
              to="/"
              className="flex items-center gap-2 text-orange-400 hover:text-orange-500 transition"
            >
              <FiHome />
              Home
            </Link>

            <span className="text-gray-300">→</span>

            <span className="text-gray-200">{breadcrumb}</span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;