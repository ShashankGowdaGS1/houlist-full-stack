import work1 from "../../assets/images/resource/work-01.png";
import work2 from "../../assets/images/resource/work-02.png";
import work3 from "../../assets/images/resource/work-03.png";
import work4 from "../../assets/images/resource/work-04.png";

const steps = [
  {
    img: work1,
    number: "01",
    title: "Choose a Category",
    desc: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem",
  },
  {
    img: work2,
    number: "02",
    title: "Find Real Estate",
    desc: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem",
  },
  {
    img: work3,
    number: "03",
    title: "Take your Keys",
    desc: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem",
  },
  {
    img: work4,
    number: "04",
    title: "Live Happily",
    desc: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem",
  },
];

export default function FollowSteps() {
  return (
    <section className="py-15 bg-[#f5f6f7]">

      {/* Heading */}
      <div className="text-center mb-10">
        <p className="uppercase tracking-[0.4em] text-primary text-sm mb-4">
          Whow it’s work
        </p>

        <h2 className="text-3xl md:text-5xl font-bold text-primary">
          Follow Easy <span className="font-light text-secondary">Steps</span>
        </h2>

        <div className="w-24 h-1 bg-secondary mx-auto mt-6 rounded-full"></div>
      </div>

      {/* Steps */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-14 px-6">

        {steps.map((step, i) => (
          <div
            key={i}
            className="group text-center transition-all duration-700 hover:translate-y-10"
          >

            {/* Circle Image */}
            <div className="relative flex justify-center">

              <div className="w-[240px] h-[240px] rounded-full bg-white p-3 shadow-md flex items-center justify-center">

                <div className="w-full h-full rounded-full overflow-hidden">

                  <img
                    src={step.img}
                    alt={step.title}
                    className="w-full h-full rounded-full object-cover transition duration-700 group-hover:scale-90"
                  />

                </div>

              </div>

              {/* Number Badge (hidden on mobile) */}
              <div className="hidden md:flex absolute top-0 right-10 w-14 h-14 rounded-full bg-primary text-white items-center justify-center font-semibold shadow-lg transition duration-700 group-hover:bg-secondary">
                {step.number}
              </div>

            </div>

            {/* Title */}
            <h3 className="text-primary text-xl font-semibold mt-8 mb-3">
              {step.title}
            </h3>

            {/* Description */}
            <p className="text-gray-500 leading-relaxed px-6">
              {step.desc}
            </p>

          </div>
        ))}

      </div>

    </section>
  );
}