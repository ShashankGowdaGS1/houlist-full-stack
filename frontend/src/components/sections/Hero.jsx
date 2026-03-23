import { useEffect, useState } from "react";

import citie01 from "../../assets/images/resource/citie-01.png";
import citie02 from "../../assets/images/resource/citie-02.png";
import citie03 from "../../assets/images/resource/citie-03.png";
import citie04 from "../../assets/images/resource/citie-04.png";

const slides = [
  {
    image: citie01,
    subtitle: "Find Your Dream Home",
    title: "Luxury Living\nIn Prime Locations",
    description:
      "Explore premium apartments and villas located in the most desirable neighborhoods designed for comfort and elegance.",
  },
  {
    image: citie02,
    subtitle: "Modern City Apartments",
    title: "Smart Homes\nFor Modern Living",
    description:
      "Discover stylish apartments with smart technology, contemporary architecture, and vibrant city surroundings.",
  },
  {
    image: citie03,
    subtitle: "Perfect Family Homes",
    title: "Space, Comfort\nAnd Security",
    description:
      "Find spacious family homes in safe communities with schools, parks, and everything your family needs nearby.",
  },
  {
    image: citie04,
    subtitle: "Investment Opportunities",
    title: "Properties That\nGrow Your Wealth",
    description:
      "Invest in high-value real estate projects with strong growth potential and trusted property management.",
  },
];

const Hero = () => {
  const [current, setCurrent] = useState(0);
  const [animate, setAnimate] = useState(true);

  useEffect(() => {
    const slider = setInterval(() => {
      setAnimate(false);

      setTimeout(() => {
        setCurrent((prev) => (prev + 1) % slides.length);
        setAnimate(true);
      }, 200);
    }, 5000);

    return () => clearInterval(slider);
  }, []);

  return (
    <section className="relative w-full h-[70vh] md:h-screen overflow-hidden">

      {/* IMAGE SLIDER */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === current ? "opacity-100 z-10" : "opacity-0"
          }`}
        >
          <img
            src={slide.image}
            alt="city"
            className="w-full h-full object-cover"
          />
        </div>
      ))}

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/50 z-20"></div>

      {/* CONTENT */}
      <div className="relative z-30 h-full flex items-center">
        <div className="container px-6">

          <div
            className={`max-w-2xl text-left text-white transition-all duration-700 ${
              animate ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >

            {/* Subtitle */}
            <span className="inline-flex px-4 py-2 mb-6 text-sm uppercase tracking-widest border border-secondary bg-secondary/20 rounded-full text-white items-center">
              <span className="w-2 h-2 mr-1 bg-secondary rounded-full animate-pulse"></span>
              {slides[current].subtitle}
            </span>

            {/* Title */}
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6 whitespace-pre-line">
              {slides[current].title}
            </h1>

            {/* Description */}
            <p className="text-gray-200 text-lg">
              {slides[current].description}
            </p>

          </div>

        </div>
      </div>

    </section>
  );
};

export default Hero;