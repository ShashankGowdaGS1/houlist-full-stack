import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { FiX } from "react-icons/fi";

const PreloaderOne = () => {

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

    }, 2500);

    return () => clearTimeout(timer);

  }, [location.pathname]);

  if (!loading) return null;

  const text = "HOULIST".split("");

  return (

    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-primary transition-opacity duration-500 ${
        fade ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >

      {/* Close button */}
      <button
        onClick={() => setLoading(false)}
        className="absolute top-6 right-6 w-10 h-10 rounded-full bg-primary-light flex items-center justify-center text-white"
      >
        <FiX size={18} />
      </button>

      <div className="flex flex-col items-center gap-16">

        {/* Loader Ring */}
        <div className="loader-ring"></div>

        {/* Text Animation */}
        <div className="relative flex text-[64px] tracking-[0.35em] font-secondary">

          {/* Layer 1 → Orange outline hollow */}
          <div className="absolute flex holo-text">
            {text.map((letter, i) => (
              <span key={i}>{letter}</span>
            ))}
          </div>

          {/* Layer 2 → Blue rotating letters */}
          <div className="flex text-primary-light">
            {text.map((letter, i) => (
              <span
                key={i}
                className="rotate-in"
                style={{ animationDelay: `${i * 0.25}s` }}
              >
                {letter}
              </span>
            ))}
          </div>

        </div>

      </div>

    </div>

  );

};

export default PreloaderOne;