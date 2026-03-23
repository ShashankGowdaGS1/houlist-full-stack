import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { FiX } from "react-icons/fi";
import { IMAGES } from "../../constants/images";


const Preloader = () => {

  const location = useLocation();
  const [loading, setLoading] = useState(true);
  const [fade, setFade] = useState(false);

  useEffect(() => {

    setLoading(true);
    setFade(false);

    const timer = setTimeout(() => {

      setFade(true);

      setTimeout(() => {
        setLoading(false);
      }, 500);

    }, 1200);

    return () => clearTimeout(timer);

  }, [location.pathname]);

  if (!loading) return null;

  return (

    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-primary transition-opacity duration-500 ${
        fade ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >

      {/* Close button */}
      <button
        onClick={() => setLoading(false)}
        className="absolute top-6 right-6 w-10 h-10 rounded-full bg-primary-light flex items-center justify-center text-white hover:scale-110 transition"
      >
        <FiX size={18} />
      </button>


      <div className="flex flex-col items-center gap-10">

        {/* Animated Loader */}
        <div className="relative w-32 h-32 flex items-center justify-center">

          {/* outer pulse */}
          <span className="absolute w-32 h-32 rounded-full border-4 border-secondary/30 animate-ping"></span>

          {/* rotating ring */}
          <span className="absolute w-28 h-28 rounded-full border-[4px] border-transparent border-t-secondary border-r-secondary animate-spin"></span>

          {/* center logo */}
          <img
            src={IMAGES.hppLogo}
            alt="HPP Real Estate"
            className="w-20 h-20 object-contain rounded-full shadow-lg"
          />

        </div>


        {/* Animated Text */}
        <div className="flex gap-0.5 text-[50px] font-secondary text-secondary tracking-widest">

          {"HOULIST".split("").map((letter, i) => (
            <span
              key={i}
              className="inline-block animate-letter"
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              {letter}
            </span>
          ))}

        </div>

      </div>

    </div>

  );

};

export default Preloader;