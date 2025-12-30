import React from "react";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaWhatsapp,
} from "react-icons/fa";

const Contact = () => {
  return (
    <section
      id="contact"
      className="py-24 bg-gradient-to-b from-slate-50 to-white"
    >
      <div className="max-w-7xl mx-auto px-4">

        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-4">
            Contact Us
          </h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            We would love to hear from you! Reach out to learn more about our
            childcare programs, schedule a visit, or ask any questions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">

          {/* Contact Info */}
          <div className="space-y-6">

            {/* Location */}
            <div className="flex items-start gap-4">
              <div className="p-3 bg-green-100 text-green-600 rounded-xl">
                <FaMapMarkerAlt />
              </div>
              <div>
                <h4 className="font-semibold text-slate-800">Location</h4>
                <p className="text-slate-600 text-sm">
                  3704 S 172ND ST <br />
                  SeaTac, WA 98188-3627
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-4">
              <div className="p-3 bg-blue-100 text-blue-600 rounded-xl">
                <FaPhoneAlt />
              </div>
              <div>
                <h4 className="font-semibold text-slate-800">Phone</h4>
                <a
                  href="tel:+12066880066"
                  className="text-slate-600 text-sm hover:text-blue-600"
                >
                  +1 (206) 688-0066
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-4">
              <div className="p-3 bg-yellow-100 text-yellow-600 rounded-xl">
                <FaEnvelope />
              </div>
              <div>
                <h4 className="font-semibold text-slate-800">Email</h4>
                <a
                  href="mailto:qalitreefamilychildcare@gmail.com"
                  className="text-slate-600 text-sm hover:text-blue-600"
                >
                  qalitreefamilychildcare@gmail.com
                </a>
              </div>
            </div>

            {/* WhatsApp (optional) */}
            <a
              href="https://wa.me/12066880066"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl font-semibold transition shadow-lg"
            >
              <FaWhatsapp className="text-xl" />
              Chat on WhatsApp
            </a>
          </div>

          {/* Contact Form */}
          <form className="bg-white p-8 rounded-2xl shadow-lg space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Your full name"
                className="w-full rounded-lg border border-slate-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Your email address"
                className="w-full rounded-lg border border-slate-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Message
              </label>
              <textarea
                rows={5}
                placeholder="Tell us about your child or ask a question"
                className="w-full rounded-lg border border-slate-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-green-600 text-white rounded-xl py-3 font-semibold hover:bg-green-700 transition"
            >
              Send Message
            </button>
          </form>
        </div>

        {/* Google Map */}
        <div className="mt-16 rounded-2xl overflow-hidden shadow-lg border">
          <iframe
            title="QALI Family Tree Childcare Location"
            src="https://www.google.com/maps?q=3704+S+172ND+ST,+SeaTac,+WA+98188&output=embed"
            width="100%"
            height="350"
            loading="lazy"
            className="border-0"
            allowFullScreen
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default Contact;
