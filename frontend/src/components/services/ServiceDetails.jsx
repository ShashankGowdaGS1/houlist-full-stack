import { useState } from "react";

import compareImg from "../../assets/images/resource/service-details.png";
import bottomImg from "../../assets/images/resource/benifits.png";

import banner1 from "../../assets/images/resource/service-details-banne-06.png";
import banner2 from "../../assets/images/resource/service-details-banner.png";
import banner3 from "../../assets/images/resource/service-details-banne-02.png";
import banner4 from "../../assets/images/resource/service-details-banne-05.png";
import banner5 from "../../assets/images/resource/service-details-banne-04.png";
import banner6 from "../../assets/images/resource/service-details-banne-03.png";

const services = [
  {
    name: "Property Management",
    image: banner1,
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    name: "Mortgage Service",
    image: banner2,
    content:
      "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  },
  {
    name: "Consulting Service",
    image: banner3,
    content:
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
  },
  {
    name: "Home Selling",
    image: banner4,
    content:
      "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
  },
  {
    name: "Home Buying",
    image: banner5,
    content:
      "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.",
  },
  {
    name: "Escrow Services",
    image: banner6,
    content:
      "Totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt.",
  },
];

const faqs = [
  {
    q: "How can I make a change to my application?",
    a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    q: "How can i make refund from your website?",
    a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    q: "Are my details secured?",
    a: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
];

export default function ServiceDetails({ activeService, setActiveService }) {

  const [activeFaq, setActiveFaq] = useState(0);

  const service = services[activeService];

  return (
    <section id="service-details" className="py-20 bg-[#f7f7f7]">

      <div className="max-w-[1300px] mx-auto px-6 grid lg:grid-cols-3 gap-10">

        {/* LEFT SIDE */}
        <div>

          {/* Service menu */}
          <div className="space-y-4 mb-10">
            {services.map((s, i) => (
              <button
                key={i}
                onClick={() => setActiveService(i)}
                className={`w-full flex justify-between items-center px-6 py-4 text-left font-semibold cursor-pointer  transition
                ${
                  activeService === i
                    ? "bg-primary text-white"
                    : "bg-[#eee] text-gray-700 hover:bg-primary hover:text-white"
                } transition-all duration-500`}
              >
                {s.name}
                <span>→</span>
              </button>
            ))}
          </div>

          {/* Contact card */}
          <div className="relative rounded-xl overflow-hidden">
            <img src={compareImg} alt="" className="w-full" />

            <div className="absolute inset-0 flex flex-col justify-center items-start p-8 text-white">
              <h3 className="text-xl font-semibold mb-4">
                Do you want to join our real estate network?
              </h3>

              <button className="bg-orange-500 px-6 py-3 rounded-md">
                Quick Contact
              </button>
            </div>
          </div>

          {/* Newsletter */}
          <div className="bg-primary text-white p-10 mt-10 rounded-xl">

            <p className="tracking-[6px] text-sm uppercase mb-4 text-center">
              Subscribe
            </p>

            <h3 className="text-3xl font-bold text-center mb-6">
              Get Newsletter
            </h3>

            <div className="w-32 h-[4px] bg-orange-400 mx-auto mb-8 rounded-full"></div>

            <input
              type="email"
              placeholder="Enter Your Email"
              className="w-full mb-4 px-4 py-3 bg-white/20 placeholder-white text-white outline-none"
            />

            <button className="w-full bg-orange-500 py-3 font-semibold hover:bg-orange-600 transition">
              Subscribe
            </button>

          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="lg:col-span-2">

          {/* Banner */}
          <img
            src={service.image}
            alt=""
            className="w-full rounded-lg mb-8"
          />

          {/* Title */}
          <h2 className="text-3xl font-bold text-primary mb-6">
            {service.name}
          </h2>

          {/* Text */}
          <p className="text-gray-600 leading-relaxed mb-10">
            {service.content}
          </p>

          {/* Service Benefits */}
          <div className="grid md:grid-cols-2 gap-10 items-center mb-16">

            <img src={bottomImg} alt="" className="w-full rounded-lg" />

            <div>

              <h3 className="text-2xl font-bold text-primary mb-4">
                Service Benifits
              </h3>

              <p className="text-gray-600 mb-6">
                Sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
              </p>

              <ul className="space-y-3 text-primary font-medium">

                <li>→ Nsectetur cing elit.</li>
                <li>→ Suspe ndisse suscipit sagittis leo.</li>
                <li>→ Entum vestibulum dignissim posuere.</li>
                <li>→ Donec eros libero, dignissim eget.</li>

              </ul>

            </div>

          </div>

          {/* FAQ */}
          <div className="space-y-6">

            {faqs.map((faq, i) => {

              const open = activeFaq === i;

              return (
                <div
                  key={i}
                  className="border rounded-2xl p-6 bg-white shadow-sm"
                >

                  <div
                    onClick={() => setActiveFaq(open ? -1 : i)}
                    className="flex justify-between items-center cursor-pointer"
                  >

                    <h3 className="text-lg font-semibold text-primary">
                      {faq.q}
                    </h3>

                    <div
                      className={`w-10 h-10 flex items-center justify-center rounded-full text-lg font-bold
                      ${open ? "bg-primary text-white" : "bg-gray-100 text-gray-500"}`}
                    >
                      {open ? "×" : "+"}
                    </div>

                  </div>

                  {open && (
                    <p className="text-gray-600 mt-4 leading-relaxed">
                      {faq.a}
                    </p>
                  )}

                </div>
              );
            })}

          </div>

        </div>

      </div>
    </section>
  );
}