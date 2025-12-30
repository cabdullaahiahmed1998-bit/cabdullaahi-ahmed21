import { useState } from "react";
import { FaTimes } from "react-icons/fa";
import { IoIosMenu } from "react-icons/io";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const links = ["Home", "Services", "Gallery", "About", "Contact"];

  return (
    <>
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur bg-white/90 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center h-20">

          {/* Logo (WAYN) */}
          <a href="#hero" className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="QALI Family Tree Childcare Logo"
              className="h-14 w-14 md:h-16 md:w-16 object-contain"
            />
            <span className="leading-tight">
              <span className="block text-xl md:text-2xl font-extrabold text-blue-600">
                QALI Family Tree
              </span>
              <span className="block text-sm md:text-base font-semibold text-slate-700">
                Childcare LLC
              </span>
            </span>
          </a>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center space-x-10 text-sm font-semibold text-slate-700">
            {links.map((link, index) => (
              <li key={index}>
                <a
                  href={`#${link.toLowerCase()}`}
                  className="relative hover:text-blue-600 transition after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-blue-600 after:transition-all hover:after:w-full"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile Toggle */}
          <button
            onClick={() => setIsOpen(true)}
            className="md:hidden text-3xl text-slate-700"
          >
            <IoIosMenu />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 left-0 h-full w-80 bg-gradient-to-b from-blue-50 to-white shadow-2xl z-50 transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-6">

          {/* Mobile Header */}
          <div className="flex justify-between items-center mb-10">
            <div className="flex items-center gap-3">
              <img
                src="/logo.png"
                alt="logo"
                className="h-14 w-14 object-contain"
              />
              <span className="text-lg font-extrabold text-blue-600">
                QALI Childcare
              </span>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="text-2xl text-slate-600"
            >
              <FaTimes />
            </button>
          </div>

          {/* Mobile Links */}
          <ul className="space-y-6 text-slate-700 font-semibold text-lg">
            {links.map((link, index) => (
              <li key={index}>
                <a
                  href={`#${link.toLowerCase()}`}
                  onClick={() => setIsOpen(false)}
                  className="block px-4 py-3 rounded-xl hover:bg-blue-100 hover:text-blue-600 transition"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default Navbar;
