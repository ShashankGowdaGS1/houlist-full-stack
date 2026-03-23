import {
  PiHouseLineLight,
  PiCurrencyDollarLight,
  PiKeyLight,
  PiBuildingsLight,
  PiHandshakeLight,
  PiHouseSimpleLight,
} from "react-icons/pi";

const services = [
  {
    title: "Property Management",
    desc: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium.",
    icon: PiHouseLineLight,
    color: "#f58634",
  },
  {
    title: "Mortgage Service",
    desc: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium.",
    icon: PiCurrencyDollarLight,
    color: "#36a3d1",
  },
  {
    title: "Consulting Service",
    desc: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium.",
    icon: PiKeyLight,
    color: "#0c3c60",
  },
  {
    title: "Home Selling",
    desc: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium.",
    icon: PiHandshakeLight,
    color: "#1d2a39",
  },
  {
    title: "Home Buying",
    desc: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium.",
    icon: PiHouseSimpleLight,
    color: "#0c3c60",
  },
  {
    title: "Escrow Services",
    desc: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium.",
    icon: PiBuildingsLight,
    color: "#f58634",
  },
];

export default function ServicesSection({ setActiveService }) {

  const handleClick = (index) => {
    setActiveService(index);

    document
      .getElementById("service-details")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="bg-[#fff5f5] py-28 relative overflow-hidden">
      <div className="max-w-[1300px] mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-24">
          <p className="tracking-[6px] text-primary uppercase mb-4">
            Our Services
          </p>

          <h2 className="text-5xl font-bold text-secondary mb-6">
            Our Main <span className="font-light">Focus</span>
          </h2>

          <div className="w-40 h-[5px] bg-orange-400 mx-auto rounded-full"></div>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

          {services.map((item, i) => {
            const Icon = item.icon;

            return (
              <div
                key={i}
                onClick={() => handleClick(i)}
                className={`cursor-pointer group relative bg-white text-center px-10 shadow-sm overflow-hidden transition-all duration-500 hover:shadow-xl
                ${i < 3 ? "lg:pt-32 lg:pb-16 lg:rounded-t-[300px]" : "lg:pt-16 lg:pb-32 lg:rounded-b-[300px]"}
                rounded-t-none pt-32 pb-16`}
              >

                {/* hover bottom line */}
                <span
                style={{ background: item.color }}
                className={`absolute h-[5px] w-0 group-hover:w-full transition-all duration-500
                ${i < 3 
                  ? "bottom-0 left-1/2 group-hover:left-0" 
                  : "lg:top-0 lg:left-1/2 lg:group-hover:left-0 bottom-0 left-1/2 group-hover:left-0"
                }`}
              />

                {/* Icon */}
                <div className="relative mx-auto mb-12 w-40 h-40 flex items-center justify-center">

                  <div className="absolute w-full h-full rounded-full border border-dashed border-gray-300"></div>

                  <div
                    style={{ background: item.color }}
                    className="relative w-28 h-28 rounded-full flex items-center justify-center text-white text-4xl overflow-hidden"
                  >

                    <span className="absolute inset-0 bg-[#fff5f5] scale-0 group-hover:scale-100 transition-transform duration-500 rounded-full"></span>

                    <Icon className="relative z-10 group-hover:text-primary transition-colors duration-300" />

                  </div>

                </div>

                {/* Title */}
                <h3 className="text-2xl font-semibold text-primary mb-4">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 leading-relaxed max-w-[260px] mx-auto">
                  {item.desc}
                </p>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}