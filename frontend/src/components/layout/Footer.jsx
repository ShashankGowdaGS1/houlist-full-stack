import { Link } from "react-router-dom";
import logo from "../../assets/logo.png";

import f1 from "../../assets/images/resource/footer-01.png";
import f2 from "../../assets/images/resource/footer-02.png";
import f3 from "../../assets/images/resource/footer-03.png";
import f4 from "../../assets/images/resource/footer-04.png";
import f5 from "../../assets/images/resource/footer-05.png";
import f6 from "../../assets/images/resource/footer-06.png";

import shape from "../../assets/images/shape/shape-03.png";

import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  Instagram,
  Linkedin,
  Twitter
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary text-white relative overflow-hidden">

      {/* background shape */}
      <img
        src={shape}
        alt=""
        className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
      />

      {/* MAIN FOOTER */}
      <div className="relative max-w-7xl mx-auto px-6 py-20 grid gap-14 md:grid-cols-2 lg:grid-cols-4">

        {/* BRAND */}
        <div className="space-y-6">

          <img src={logo} className="h-12" />



          <div className="space-y-3 text-lg">

            <a
              href="https://www.google.com/maps?q=Pixela+Media+Pvt+Ltd+Angondhalli+Hassan+Karnataka+India"
              target="_blank"
              className="flex items-start gap-3 hover:text-secondary transition"
            >
              <MapPin size={18} className="text-secondary mt-1" />
              <span>
                1st Floor, Akshaya Arcade<br/>
                Hassan, Karnataka, India
              </span>
            </a>

            <a
              href="tel:+919876543210"
              className="flex items-center gap-3 hover:text-secondary transition"
            >
              <Phone size={18} className="text-secondary"/>
              +91 98765 43210
            </a>

            <a
              href="mailto:info@houlist.com"
              className="flex items-center gap-3 hover:text-secondary transition"
            >
              <Mail size={18} className="text-secondary"/>
              info@houlist.com
            </a>

          </div>

        </div>


        {/* SEARCH */}
        <div>

          <h3 className="text-lg font-bold mb-6">
            Property Search
          </h3>

          <ul className="space-y-3 text-white text-lg">

            <li>
              <Link to="/property" className="hover:text-secondary">
                Homes for sale
              </Link>
            </li>

            <li>
              <Link to="/property" className="hover:text-secondary">
                Homes for rent
              </Link>
            </li>

            <li>
              <Link to="/property" className="hover:text-secondary">
                Apartment for sale
              </Link>
            </li>

            <li>
              <Link to="/property" className="hover:text-secondary">
                Apartment for rent
              </Link>
            </li>

          </ul>

        </div>


        {/* COMPANY */}
        <div>

          <h3 className="text-lg font-bold mb-6">
            Company
          </h3>

          <ul className="space-y-3 text-white text-lg">

            <li>
              <Link to="/about" className="hover:text-secondary">
                About Us
              </Link>
            </li>

            <li>
              <Link to="/services" className="hover:text-secondary">
                Services
              </Link>
            </li>

            <li>
              <Link to="/blog" className="hover:text-secondary">
                Blog
              </Link>
            </li>

            <li>
              <Link to="/contact" className="hover:text-secondary">
                Contact
              </Link>
            </li>

          </ul>

        </div>


        {/* NEWSLETTER */}
        <div>

          <h3 className="text-lg font-bold mb-6">
            Newsletter
          </h3>

          <p className="text-white text-lg mb-4">
            Subscribe to receive latest real estate insights.
          </p>

          <div className="flex">

            <input
              type="email"
              placeholder="Your email"
              className="w-full px-4 py-3 text-white text-sm outline-none rounded-l-md border border-slate-500 bg-primary-light/20"
            />

            <button
              className="px-4 bg-secondary text-white rounded-r-md hover:bg-primary-light transition"
            >
              Subscribe
            </button>

          </div>


          {/* SOCIAL */}
          <div className="flex gap-4 mt-6">

            {[Facebook,Instagram,Linkedin,Twitter].map((Icon,i)=>(
              <div
                key={i}
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-secondary transition cursor-pointer"
              >
                <Icon size={18}/>
              </div>
            ))}

          </div>

        </div>

      </div>


      {/* GALLERY STRIP */}
      <div className="border-t border-white/10 py-8">

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-3 sm:grid-cols-6 gap-4">

          {[f1,f2,f3,f4,f5,f6].map((img,i)=>(
            <Link to="/gallery" key={i}>
              <img
                src={img}
                className="w-full h-24 object-cover rounded-md hover:scale-105 transition"
              />
            </Link>
          ))}

        </div>

      </div>


      {/* COPYRIGHT */}
      <div className="border-t border-white/10 py-6 text-center text-sm text-white/70">

        Copyright © {new Date().getFullYear()} by{" "}
        <span className="text-secondary font-semibold">
         Hoysala Prime properties
        </span>. All Rights Reserved.

      </div>

    </footer>
  );
}