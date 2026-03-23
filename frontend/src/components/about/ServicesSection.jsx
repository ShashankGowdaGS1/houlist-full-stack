import {
  FileCheck,
  Map,
  Briefcase,
  CarFront,
  ShieldCheck,
  TrendingUp
} from "lucide-react";

export default function OurServices() {

  const services = [
    {
      icon: <FileCheck size={34} />,
      title: "Transparent Documentation",
      desc: "We ensure all property documents are clear, verified, and legally compliant for a safe purchase."
    },
    {
      icon: <Map size={34} />,
      title: "Premium Plot Investment",
      desc: "Discover high-value land and plot opportunities in rapidly developing locations."
    },
    {
      icon: <Briefcase size={34} />,
      title: "Real Estate Consultation",
      desc: "Our experts guide you through buying, selling, and investing in real estate."
    },
    {
      icon: <CarFront size={34} />,
      title: "Site Visit Assistance",
      desc: "We arrange and guide property visits so you can confidently evaluate your options."
    },
    {
      icon: <ShieldCheck size={34} />,
      title: "Legal Property Verification",
      desc: "Our legal checks ensure the property is dispute-free and ready for secure ownership."
    },
    {
      icon: <TrendingUp size={34} />,
      title: "Investment Guidance",
      desc: "Receive expert advice on properties that deliver strong long-term growth and returns."
    }
  ];

  return (

    <section className="py-15 bg-muted">

      <div className="container">

        {/* TITLE */}
        <div className="text-center mb-16">

          <p
            className="uppercase tracking-[0.45em] text-sm mb-4"
            style={{ color: "var(--color-primary)" }}
          >
            OUR SERVICES
          </p>

          <h2
            className="text-5xl md:text-6xl font-bold"
            style={{ color: "var(--color-primary)" }}
          >
            Real Estate <span className="font-light text-secondary">Services</span>
          </h2>

          <div
            className="w-20 h-1 mx-auto mt-6 rounded"
            style={{ background: "var(--color-secondary)" }}
          />

        </div>


        {/* SERVICE CARDS */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

          {services.map((service, index) => (

            <div
              key={index}
              className="
              group p-10 rounded-2xl text-center
              transition-all duration-500
              hover:-translate-y-4
              "
              style={{
                background: "white",
                boxShadow: "var(--shadow-card)"
              }}
            >

              {/* ICON */}
              <div
                className="
                w-16 h-16 mx-auto flex items-center justify-center
                rounded-full mb-6
                transition-all duration-500
                group-hover:scale-110
                "
                style={{
                  background: "rgba(44,172,226,0.1)",
                  color: "var(--color-primary)"
                }}
              >
                {service.icon}
              </div>

              {/* TITLE */}
              <h3
                className="text-xl font-semibold mb-3"
                style={{ color: "var(--color-primary-dark)" }}
              >
                {service.title}
              </h3>

              {/* DESCRIPTION */}
              <p className="text-sm leading-relaxed text-muted-foreground">
                {service.desc}
              </p>

              {/* HOVER LINE */}
              <div
                className="
                w-0 h-[3px] mx-auto mt-6
                transition-all duration-500
                group-hover:w-16
                "
                style={{ background: "var(--color-secondary)" }}
              />

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}