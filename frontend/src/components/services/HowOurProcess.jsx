import {
  MessageCircle,
  MapPin,
  FileCheck,
  Car,
  CheckCircle
} from "lucide-react";
import { useState } from "react";

const steps = [
  {
    icon: MessageCircle,
    title: "Consultation",
    desc: "Discuss your property needs and investment goals with our real estate experts."
  },
  {
    icon: MapPin,
    title: "Location Selection",
    desc: "Explore high-potential projects and locations that match your preferences."
  },
  {
    icon: FileCheck,
    title: "Legal Verification",
    desc: "We verify property documents and ensure legal transparency."
  },
  {
    icon: Car,
    title: "Site Visit",
    desc: "Visit shortlisted properties with our team and evaluate the project."
  },
  {
    icon: CheckCircle,
    title: "Secure Investment",
    desc: "Complete your purchase safely with our documentation support."
  }
];

export default function HowOurProcess() {

  const [ active, setActive ] = useState(null);

  return (
    <section className="py-15 bg-background">

      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-20">

          <p className="uppercase tracking-[0.35em] text-primary text-sm mb-4">
            Our Process
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-primary">
            How It <span className="text-secondary font-light">Works</span>
          </h2>

          <div className="w-20 h-[3px] bg-secondary mx-auto mt-6"></div>

        </div>


        {/* Timeline */}
        <div className="relative">

          {/* connecting line */}
          <div className="hidden lg:block absolute top-12 left-0 w-full h-[2px] bg-border"></div>

          <div className=" grid md:grid-cols-2 lg:grid-cols-5 gap-14">

            {steps.map((step, i) => {
              const Icon = step.icon;

              return (
                <div key={i} onMouseEnter={() => setActive(i)} onMouseLeave={() => setActive(false)}  className="relative text-center">

                  {/* Step circle */}
                  <div className="relative w-20 h-20 mx-auto flex items-center justify-center rounded-full bg-primary text-white shadow-soft">

                    <Icon size={28} />

                    {/* Step Number */}
                    <span className="absolute -top-2 -right-2 bg-secondary text-white text-xs w-7 h-7 flex items-center justify-center rounded-full font-semibold shadow-md">
                    {i + 1}
                    </span>
                    {active === i && (
                      <span className="absolute -top-2 -right-2 bg-secondary text-white text-xs w-7 h-7 flex items-center justify-center rounded-full font-semibold shadow-md animate-ping">
                      {i + 1}
                      </span>
                    )}

                  </div>
                  {/* Content */}
                  <div className="mt-8">

                    <h3 className="text-lg font-semibold text-primary mb-3">
                      {step.title}
                    </h3>

                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {step.desc}
                    </p>

                  </div>

                </div>
              );
            })}

          </div>

        </div>

      </div>

    </section>
  );
}