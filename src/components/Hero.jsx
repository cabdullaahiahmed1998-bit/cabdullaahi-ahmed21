import React from "react";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-blue-100 via-white to-green-100 py-28"
    >
      {/* Soft Decorative Shapes */}
      <div className="absolute -top-32 -left-32 w-72 h-72 bg-blue-200/50 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-32 -right-32 w-72 h-72 bg-green-200/50 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto px-4 text-center">
        {/* Heading */}
        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-800 leading-tight">
          A Safe & Loving Place for  
          <span className="block text-blue-600 mt-2">
            Your Child to Grow
          </span>
        </h1>

        {/* Description */}
        <p className="mt-6 text-lg md:text-xl text-slate-600 max-w-3xl mx-auto">
          At <span className="font-semibold text-blue-600">
            QALI Family Tree Childcare LLC
          </span>, we provide a nurturing, secure, and engaging environment
          where children learn, play, and thrive every day.
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
          <a
            href="#services"
            className="px-10 py-4 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold transition shadow-lg text-center"
          >
            Our Programs
          </a>

          <a
            href="#contact"
            className="px-10 py-4 rounded-full border-2 border-blue-600 text-blue-600 hover:bg-blue-50 transition font-semibold text-center"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
