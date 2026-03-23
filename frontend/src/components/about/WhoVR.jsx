import Slider from "react-slick";

import one from "../../assets/images/resource/one.png";
import two from "../../assets/images/resource/two.png";
import three from "../../assets/images/resource/three.png";
import four from "../../assets/images/resource/four.png";

import soldImg from "../../assets/images/resource/sold-img.png";
import cityShape from "../../assets/images/shape/city-shap.png";

const places = [
  { img: one, city: "Galveston", time: "2 hours away" },
  { img: two, city: "San Francisco", time: "3 hours away" },
  { img: three, city: "Dunao, California", time: "4 hours away" },
  { img: four, city: "Liverpool, California", time: "5 hours away" },
  { img: one, city: "Galveston", time: "2 hours away" },
  { img: two, city: "San Francisco", time: "3 hours away" },
  { img: three, city: "Dunao, California", time: "4 hours away" },
  { img: four, city: "Liverpool, California", time: "5 hours away" },
];

export default function WhoVR() {

  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    speed: 600,
    autoplaySpeed: 3000,
    slidesToShow: 4,
    slidesToScroll: 1,
    arrows: false,
    accessibility: false,
    pauseOnFocus: false,
    focusOnSelect: false,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 500, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <>
      {/* WHO WE ARE */}
      <section className="py-24 bg-[#f3f4f6]">

        {/* Heading */}
        <div className="text-center mb-16">
          <p className="uppercase tracking-[0.4em] text-primary text-sm mb-4">
            Who We Are
          </p>

          <h2 className="text-5xl font-bold text-primary">
            Find Places To
          </h2>

          <h3 className="text-5xl font-light text-primary mt-2">
            Stay Nearby
          </h3>

          <div className="w-24 h-1 bg-secondary mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Slider */}
        <div className="max-w-6xl mx-auto px-6 overflow-hidden">

          <Slider {...settings}>

            {places.map((place, i) => (
              <div key={i}>

                <div className="px-4">

                  <div className="flex flex-col items-center gap-5  rounded-xl  p-4">

                    {/* Image */}
                    <div className="w-20 h-20 rounded-full overflow-hidden flex-shrink-0">
                      <img
                        src={place.img}
                        alt={place.city}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Text */}
                    <div>
                      <h4 className="text-primary font-semibold text-lg">
                        {place.city}
                      </h4>

                      <p className="text-gray-500 text-sm">
                        {place.time}
                      </p>
                    </div>

                  </div>

                </div>

              </div>
            ))}

          </Slider>

        </div>

      </section>


      {/* SOLD PROPERTIES */}
      <section className="relative py-28 bg-[#f6f7f8] overflow-hidden">

        {/* background city */}
        <img
          src={cityShape}
          alt="city"
          className="absolute inset-0 w-full h-full object-contain opacity-[1] pointer-events-none"
        />

        <div className="relative max-w-7xl mx-auto px-6">

          <div className="grid md:grid-cols-2 bg-white rounded-[35px] overflow-hidden shadow-xl">

            {/* LEFT IMAGE */}
            <div className="h-full">
              <img
                src={soldImg}
                alt="sold property"
                className="w-full h-full object-cover"
              />
            </div>

            {/* RIGHT CONTENT */}
            <div className="p-16 flex flex-col justify-center">

              <p className="uppercase tracking-[0.35em] text-primary text-sm mb-4">
                Our Showcase
              </p>

              <h2 className="text-5xl font-bold text-primary">
                Sold Properties
              </h2>

              <div className="w-24 h-1 bg-secondary mt-4 mb-12 rounded-full"></div>

              <div className="mb-10">
                <h3 className="text-2xl font-semibold text-primary">
                  67 Beverly Park Ct | Beverly Hills
                </h3>

                <p className="text-secondary text-3xl font-bold mt-3">
                  $160,000,000
                </p>

                <p className="text-gray-500 mt-4 leading-relaxed">
                  Authentic Italian village encompassing the largest assemblage
                  in Beverly Park. On over nine acres, accessed by its own street...
                </p>
              </div>

              <hr className="mb-10" />

              <div>
                <h3 className="text-2xl font-semibold text-primary">
                  Nimes Rd | Los Angeles
                </h3>

                <p className="text-secondary text-3xl font-bold mt-3">
                  $150,000,000
                </p>

                <p className="text-gray-500 mt-4 leading-relaxed">
                  Authentic Italian village encompassing the largest assemblage
                  in Beverly Park. On over nine acres, accessed by its own street...
                </p>
              </div>

              <div className="flex gap-4 mt-12">
                <button className="w-12 h-12 flex items-center justify-center bg-gray-100 rounded hover:bg-secondary hover:text-white transition">
                  ←
                </button>

                <button className="w-12 h-12 flex items-center justify-center bg-gray-100 rounded hover:bg-secondary hover:text-white transition">
                  →
                </button>
              </div>

            </div>

          </div>

        </div>

      </section>
    </>
  );
}