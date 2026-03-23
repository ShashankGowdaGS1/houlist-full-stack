import aboutImg from "../../assets/images/gallery/pro-04.jpg";

export default function AboutIntro() {
  return (
    <section className="py-15 bg-background">

      <div className="container">

        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* LEFT TEXT */}
          <div>

            <p
              className="uppercase tracking-[0.45em] text-sm mb-4"
              style={{ color: "var(--color-primary)" }}
            >
              ABOUT HOYSALA
            </p>

            <h2
              className="text-5xl font-bold leading-tight mb-6"
              style={{ color: "var(--color-primary)" }}
            >
              Hoysala Prime <br />
              <span className="font-light text-secondary">Properties</span>
            </h2>

            <p className="text-gray-600 leading-relaxed mb-6">
              Hoysala Prime Properties is committed to delivering premium
              real estate opportunities across the most desirable locations.
              With years of experience in the property market, we help buyers,
              investors, and families discover homes that combine comfort,
              convenience, and long-term value.
            </p>

            <p className="text-gray-600 leading-relaxed mb-8">
              Our mission is to simplify the property buying experience by
              offering verified listings, transparent pricing, and expert
              guidance at every step. Whether you are searching for a luxury
              villa, a modern apartment, or an investment property, Hoysala
              Prime Properties ensures you find the perfect place to call home.
            </p>

            <button
              className="px-8 py-3 rounded-lg font-medium text-white"
              style={{ background: "var(--color-secondary)" }}
            >
              Explore Properties
            </button>

          </div>


          {/* RIGHT IMAGE */}
          <div className="relative">

            <img
              src={aboutImg}
              alt="Hoysala Properties"
              className="w-full rounded-2xl object-cover shadow-lg"
            />

            {/* decorative shape */}
            <div
              className="absolute -bottom-6 -left-6 w-32 h-32 rounded-2xl -z-10"
              style={{ background: "var(--color-primary-light)" }}
            />

          </div>

        </div>

      </div>

    </section>
  );
}