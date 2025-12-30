import React from "react";
import abdi from "../images/abdi.jpeg";

const About = () => {
  return (
    <section className="py-20 bg-gray-50" id="about">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-10">

        {/* Image */}
        <div className="md:w-1/2">
          <img
            className="rounded-xl shadow-md w-full"
            src={abdi}
            alt="QALI Family Tree Childcare"
          />
        </div>

        {/* Content */}
        <div className="md:w-1/2 text-center md:text-left">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            About Us
          </h2>

          <p className="text-gray-600 mb-4">
            At <span className="font-semibold text-blue-600">
              QALI Family Tree Childcare LLC
            </span>, our mission is to provide a nurturing, safe, and
            developmentally appropriate environment for children of all ages.
          </p>

          <p className="text-gray-600">
            We are dedicated to promoting emotional well-being, intellectual
            curiosity, physical development, and strong social skills through
            structured play, guided learning, and loving care. Our experienced
            caregivers work closely with each child to support their individual
            growth, confidence, and readiness for lifelong learning, while
            creating a warm and supportive atmosphere where families feel
            welcomed and valued.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
