import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FiMenu, FiX, FiCalendar } from "react-icons/fi";
import { IMAGES } from "../../constants/images";
import { Plus, X } from "lucide-react";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  {
    name: "Pages",
    dropdown: [
      { name: "Gallery", path: "/gallery" },
      { name: "Property", path: "/property" },
      { name: "Services", path: "/services" },
      { name: "FAQ", path: "/faq" },
    ],
  },
  { name: "Blog", path: "/blog" },
  { name: "Contact Us", path: "/contact" },
];

export default function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [consultModal, setConsultModal] = useState(false);
  const [successMsg, setSuccessMsg] = useState(false);

  const location = useLocation();
  const isHome = location.pathname === "/";

  const textColor = scrolled
    ? "text-primary-foreground"
    : isHome
    ? "text-primary-foreground"
    : "text-primary";

  const logo = scrolled
    ? IMAGES.logoWhite
    : isHome
    ? IMAGES.logoWhite
    : IMAGES.logoDark;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    setSuccessMsg(true);

    setTimeout(() => {
      setConsultModal(false);
      setSuccessMsg(false);
    }, 3000);
  }

  return (
    <>
      {/* HEADER */}
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500
        ${scrolled ? "bg-primary h-[96px] shadow-md" : "bg-transparent h-[120px] pt-4"}`}
      >
        <div className="container mx-auto px-6">

          <div
            className={`flex items-center justify-between transition-all duration-500
            ${scrolled ? "h-[96px]" : "h-[120px]"}`}
          >

            {/* LOGO */}
            <Link to="/">
              <img src={logo} alt="logo" className="h-12" />
            </Link>

            {/* DESKTOP MENU */}
            <nav className="hidden lg:flex items-center gap-12">

              {navLinks.map((link) => {

                const isDropdownActive =
                  link.dropdown &&
                  link.dropdown.some(
                    (item) => location.pathname === item.path
                  );

                return (
                  <div key={link.name} className="relative group">

                    {link.path ? (
                      <NavLink
                        to={link.path}
                        className={({ isActive }) =>
                          `relative font-semibold text-[17px] uppercase pb-2
                          ${isActive ? "text-secondary" : textColor}
                          after:content-[''] after:absolute after:left-1/2 after:-translate-x-1/2 after:bottom-0
                          after:h-0.5 after:bg-secondary after:w-0
                          after:transition-all after:duration-500
                          hover:after:w-full hover:text-secondary
                          ${isActive ? "after:w-full" : ""}`
                        }
                      >
                        {link.name}
                      </NavLink>
                    ) : (
                      <span
                        className={`relative font-semibold text-[17px] uppercase pb-2 cursor-pointer
                        ${isDropdownActive ? "text-secondary" : textColor}
                        after:content-[''] after:absolute after:left-1/2 after:-translate-x-1/2 after:bottom-0
                        after:h-0.5 after:bg-secondary after:w-0
                        after:transition-all after:duration-500
                        hover:after:w-full hover:text-secondary
                        ${isDropdownActive ? "after:w-full" : ""}`}
                      >
                        {link.name}
                      </span>
                    )}

                    {/* DROPDOWN */}
                    {link.dropdown && (
                      <div
                        className="absolute left-0 top-full pt-4 w-[220px] z-50
                        opacity-0 invisible translate-y-3
                        group-hover:opacity-100 group-hover:visible group-hover:translate-y-0
                        transition-all duration-300"
                      >
                        <div className="bg-white rounded-lg shadow-lg overflow-hidden">

                          {link.dropdown.map((item) => (
                            <Link
                              key={item.name}
                              to={item.path}
                              className="block px-6 py-3 text-gray-700 hover:bg-gray-100 transition"
                            >
                              {item.name}
                            </Link>
                          ))}

                        </div>
                      </div>
                    )}

                  </div>
                );
              })}

            </nav>

            {/* RIGHT SIDE */}
            <div className="flex items-center gap-6">

              <button
                onClick={() => setConsultModal(true)}
                className="hidden lg:inline-flex items-center gap-2 bg-secondary text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
              >
                <FiCalendar />
                Book Consultation
              </button>

              <Link
                to="/admin-login"
                className="hidden lg:inline-flex items-center gap-2 bg-secondary text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
              >
                Admin login
              </Link>

              {/* MOBILE MENU BUTTON */}
              <button
                className={`lg:hidden text-2xl ${textColor}`}
                onClick={() => setMenuOpen(true)}
              >
                <FiMenu />
              </button>

            </div>

          </div>
        </div>
      </header>

      {/* MOBILE MENU */}
      <div
        className={`fixed inset-0 z-[998] lg:hidden transition-all duration-300
        ${menuOpen ? "opacity-100 visible" : "opacity-0 invisible"}`}
      >

        <div
          className="absolute inset-0 bg-black/50"
          onClick={() => setMenuOpen(false)}
        />

        <div
          className={`absolute right-0 top-0 h-full w-[300px] bg-primary text-white
          transform transition-transform duration-300
          ${menuOpen ? "translate-x-0" : "translate-x-full"}`}
        >

          {/* TOP */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-white/20">

            <img src={IMAGES.logoWhite} alt="logo" className="h-8" />

            <button onClick={() => setMenuOpen(false)}>
              <FiX size={22} />
            </button>

          </div>

          {/* MENU ITEMS */}
          <div className="p-6 space-y-5">

            {navLinks.map((link, index) => (

              <div key={link.name}>

                {link.path && !link.dropdown && (

                  <Link
                    to={link.path}
                    onClick={() => setMenuOpen(false)}
                    className="block font-semibold text-lg hover:text-secondary"
                  >
                    {link.name}
                  </Link>

                )}

                {link.dropdown && (

                  <div>

                    <button
                      onClick={() =>
                        setMobileDropdown(
                          mobileDropdown === index ? null : index
                        )
                      }
                      className="flex justify-between w-full font-semibold text-lg"
                    >
                      {link.name}
                      <span>{mobileDropdown === index ? <X className="text-white/60 size-5"/> : <Plus className="text-white/60 size-5"/> }</span>
                    </button>

                    <div
                      className={`overflow-hidden transition-all duration-300
                      ${mobileDropdown === index ? "max-h-40 mt-3" : "max-h-0"}`}
                    >

                      <div className="pl-4 space-y-2">

                        {link.dropdown.map((item) => (

                          <Link
                            key={item.name}
                            to={item.path}
                            onClick={() => setMenuOpen(false)}
                            className="block text-white/80 hover:text-secondary"
                          >
                            {item.name}
                          </Link>

                        ))}

                      </div>

                    </div>

                  </div>

                )}

              </div>

            ))}

          </div>

        </div>

      </div>

      {/* CONSULTATION MODAL */}
      {consultModal && (

        <div
          className="fixed inset-0 z-[999] flex items-center justify-center bg-black/60"
          onClick={() => setConsultModal(false)}
        >

          <div
            className="bg-white rounded-xl w-[95%] max-w-lg p-8 relative"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              onClick={() => setConsultModal(false)}
              className="absolute top-4 right-4 text-gray-600"
            >
              <FiX size={22} />
            </button>

            {!successMsg ? (
              <>
                <h2 className="text-2xl font-bold text-primary mb-6">
                  Book Consultation
                </h2>

                <form className="space-y-4" onSubmit={handleSubmit}>

                  <input
                    type="text"
                    placeholder="Full Name"
                    required
                    className="w-full border border-border px-4 py-3 rounded-md"
                  />

                  <input
                    type="email"
                    placeholder="Email Address"
                    required
                    className="w-full border border-border px-4 py-3 rounded-md"
                  />

                  <input
                    type="tel"
                    placeholder="Phone Number"
                    required
                    className="w-full border border-border px-4 py-3 rounded-md"
                  />

                  <input
                    type="date"
                    required
                    className="w-full border border-border px-4 py-3 rounded-md"
                  />

                  <textarea
                    rows="3"
                    placeholder="Message"
                    className="w-full border border-border px-4 py-3 rounded-md"
                  />

                  <button
                    type="submit"
                    className="w-full bg-secondary text-white py-3 rounded-md"
                  >
                    Submit Consultation
                  </button>

                </form>
              </>
            ) : (

              <div className="text-center py-10">
                <h3 className="text-2xl font-bold text-primary mb-2">
                  Consultation Booked!
                </h3>

                <p className="text-muted-foreground">
                  Our team will contact you shortly.
                </p>
              </div>

            )}

          </div>

        </div>
      )}

    </>
  );
}