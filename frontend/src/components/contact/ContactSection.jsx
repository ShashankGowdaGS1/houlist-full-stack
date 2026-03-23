import { FiPhoneCall, FiMail, FiArrowRight } from "react-icons/fi";

const ContactSection = () => {
  return (
    <>
      {/* CONTACT SECTION */}
      <section className="py-24 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16">

          {/* LEFT SIDE */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
              Let's talk!
            </h2>

            <p className="text-gray-600 mb-10 leading-relaxed">
              Have questions about properties or services? Our team is here to
              help you find the perfect home or investment opportunity.
            </p>

            {/* Phone */}
            <div className="flex items-center gap-6 mb-10">
              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-gray-100 text-secondary text-2xl shadow-sm">
                <FiPhoneCall />
              </div>

              <div>
                <p className="text-primary font-semibold text-lg">Call us</p>

                <a
                  href="tel:+912345678901"
                  className="text-secondary text-3xl font-bold hover:underline"
                >
                  +91 2345 6789 01
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 flex items-center justify-center rounded-full bg-gray-100 text-primary-light text-2xl shadow-sm">
                <FiMail />
              </div>

              <div>
                <p className="text-primary font-semibold text-lg">
                  Email Address
                </p>

                <a
                  href="mailto:info@houlist.com"
                  className="text-primary-light text-2xl font-bold hover:underline"
                >
                  info@houlist.com
                </a>
              </div>
            </div>
          </div>


          {/* RIGHT SIDE FORM */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
              Send us a message
            </h2>

            <p className="text-gray-600 mb-10 leading-relaxed">
              Fill out the form and our team will contact you shortly.
            </p>

            <form className="space-y-6">

              {/* Inputs */}
              <div className="grid md:grid-cols-2 gap-6">

                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full border border-gray-200 px-4 py-4 outline-none focus:border-primary"
                />

                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full border border-gray-200 px-4 py-4 outline-none focus:border-primary"
                />

              </div>

              {/* Message */}
              <textarea
                rows="6"
                placeholder="Message"
                className="w-full border border-gray-200 px-4 py-4 outline-none focus:border-primary"
              ></textarea>

              {/* Checkbox */}
              <div className="flex items-center gap-3 text-gray-600 text-sm">
                <input type="checkbox" className="w-4 h-4" />
                <p>
                  Save my name and email for the next time I contact you.
                </p>
              </div>

              {/* Button */}
              <button className="flex items-center gap-3 bg-secondary hover:bg-primary text-white px-8 py-4 rounded transition">
                Send Your Message
                <FiArrowRight />
              </button>

            </form>
          </div>

        </div>
      </section>


      {/* GOOGLE MAP SECTION */}
      <section className="w-full h-[450px]">

        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d372.5424389108017!2d76.11038670642965!3d13.009338930183262!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba5490079a50e27%3A0x979108437bba3fe3!2sPixela%20Media%20Pvt.%20Ltd!5e0!3m2!1sen!2sin!4v1773303168940!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          title="Pixela Media Location"
        />

      </section>
    </>
  );
};

export default ContactSection;