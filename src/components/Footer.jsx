import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="relative mt-16 border-t border-slate-800 bg-gradient-to-b from-slate-950 to-slate-900 text-slate-200">

      {/* Top gradient line */}
      <div className="h-1 w-full bg-gradient-to-r from-sky-500 via-indigo-500 to-blue-500" />

      <div className="max-w-7xl mx-auto px-4 py-12 grid gap-10 md:grid-cols-4 text-center md:text-left">

        {/* Brand */}
        <div className="space-y-3">
          <h2 className="text-2xl font-bold text-sky-400">
            QALI Family Tree Childcare LLC
          </h2>
          <p className="text-sm text-slate-400 max-w-xs mx-auto text-center">
            QALI Family Tree Childcare LLC is committed to providing a safe,
            nurturing, and supportive environment where children can grow,
            learn, and thrive. We partner with families to support each child’s
            emotional, social, and educational development with care and love.
          </p>
        </div>

        {/* Quick Links */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-100">
            Quick Links
          </h3>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><a href="#home" className="hover:text-sky-300">Home</a></li>
            <li><a href="#services" className="hover:text-sky-300">Programs</a></li>
            <li><a href="#gallery" className="hover:text-sky-300">Gallery</a></li>
            <li><a href="#about" className="hover:text-sky-300">About Us</a></li>
            <li><a href="#contact" className="hover:text-sky-300">Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-100">
            Contact Us
          </h3>
          <ul className="space-y-2 text-sm text-slate-400">
            <li className="flex items-center justify-center md:justify-start gap-2">
              <FaMapMarkerAlt className="text-sky-400" />
              <span>
                3704 S 172ND ST <br />
                SeaTac, WA 98188-3627
              </span>
            </li>
            <li className="flex items-center justify-center md:justify-start gap-2">
              <FaPhoneAlt className="text-sky-400" />
              <a href="tel:+12066880066" className="hover:text-sky-300">
                +1 (206) 688-0066
              </a>
            </li>
            <li className="flex items-center justify-center md:justify-start gap-2">
              <FaEnvelope className="text-sky-400" />
              <a
                href="mailto:qalitreefamilychildcare@gmail.com"
                className="hover:text-sky-300 break-all"
              >
                qalitreefamilychildcare@gmail.com
              </a>
            </li>
          </ul>
        </div>

        {/* Social Links */}
        <div className="space-y-3">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-100">
            Follow Us
          </h3>
          <div className="flex justify-center md:justify-start gap-4">
            <SocialIcon><FaFacebookF /></SocialIcon>
            <SocialIcon><FaTwitter /></SocialIcon>
            <SocialIcon><FaLinkedinIn /></SocialIcon>
            <SocialIcon><FaInstagram /></SocialIcon>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-slate-800 py-4 text-center text-xs text-slate-500">
        © {new Date().getFullYear()}{" "}
        <span className="text-slate-300 font-medium">
          QALI Family Tree Childcare LLC
        </span>
        . All rights reserved.
      </div>
    </footer>
  );
};

function SocialIcon({ children }) {
  return (
    <a
      href="#"
      className="inline-flex h-9 w-9 items-center justify-center rounded-full
                 border border-slate-700 bg-slate-900
                 hover:border-sky-400 hover:text-sky-300
                 transition-colors"
    >
      {children}
    </a>
  );
}

export default Footer;
