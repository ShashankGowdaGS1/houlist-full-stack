import { Users, Building2, Landmark, MapPin } from "lucide-react";

export default function WhyChooseHoulist() {

  const features = [
    {
      icon: <Users size={32} />,
      title: "Trusted by Thousands",
      desc: "Thousands of buyers and sellers trust Houlist for secure and reliable property transactions."
    },
    {
      icon: <Building2 size={32} />,
      title: "Wide Range of Properties",
      desc: "Explore apartments, villas, plots, and commercial spaces across multiple cities."
    },
    {
      icon: <Landmark size={32} />,
      title: "Easy Financing",
      desc: "We help you connect with trusted banks and partners for smooth home loan approvals."
    },
    {
      icon: <MapPin size={32} />,
      title: "Prime Locations",
      desc: "Discover properties in high-growth areas with excellent connectivity and infrastructure."
    }
  ];

  return (

    <section className="py-15 bg-muted">

      <div className="container">

        {/* TITLE */}
        <div className="text-center mb-16">
          <h2
            className="text-5xl md:text-6xl font-bold leading-tight"
            style={{ color: "var(--color-primary)" }}
          >
            Why Choose <span className="text-secondary font-light">Us?</span>
          </h2>
           <p className="text-primary font-semibold">trusted real partner designed to secure your future investment</p>
          <div
            className="w-20 h-1 mx-auto mt-6 rounded"
            style={{ background: "var(--color-secondary)" }}
          />
        </div>


        {/* CARDS */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">

          {features.map((item, index) => (

            <div
              key={index}
              className="
              group p-10 rounded-2xl text-center
              transition-all duration-500
              hover:-translate-y-3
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
                {item.icon}
              </div>

              {/* TITLE */}
              <h3
                className="text-xl font-semibold mb-3"
                style={{ color: "var(--color-primary-dark)" }}
              >
                {item.title}
              </h3>

              {/* DESCRIPTION */}
              <p className="text-sm leading-relaxed text-muted-foreground">
                {item.desc}
              </p>

              {/* HOVER BAR */}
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