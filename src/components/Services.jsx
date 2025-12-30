import React from "react";
import { FaBaby, FaChild, FaSchool } from "react-icons/fa";

const programs = [
  {
    title: "Infants (6 Weeks – 12 Months)",
    icon: <FaBaby />,
    accent: "from-pink-100 to-pink-50 text-pink-600",
    border: "border-pink-200",
    goals: [
      "Foster secure attachment and trust",
      "Encourage sensory exploration",
      "Support gross and fine motor development",
      "Stimulate early language awareness",
    ],
    activities: [
      "Tummy time and soft play",
      "Music and lullabies",
      "Storytime and picture books",
      "Gentle sensory play (textures, rattles, mirrors)",
      "Outdoor strolls and nature observation",
    ],
  },
  {
    title: "Toddlers (1 – 3 Years)",
    icon: <FaChild />,
    accent: "from-green-100 to-green-50 text-green-600",
    border: "border-green-200",
    goals: [
      "Build independence and confidence",
      "Support language and communication skills",
      "Develop fine and gross motor abilities",
      "Introduce cooperative play and sharing",
    ],
    activities: [
      "Art and sensory exploration",
      "Music, dance, and movement games",
      "Storytelling and early literacy games",
      "Building blocks and sorting activities",
      "Outdoor play and group activities",
    ],
  },
  {
    title: "Preschool & School-Age (4 – 12 Years)",
    icon: <FaSchool />,
    accent: "from-yellow-100 to-yellow-50 text-yellow-600",
    border: "border-yellow-200",
    goals: [
      "Strengthen academic readiness and creativity",
      "Promote positive social interactions",
      "Encourage problem-solving and critical thinking",
      "Support healthy routines and responsibility",
    ],
    activities: [
      "Reading, writing, and math enrichment",
      "Science and nature exploration",
      "Arts and crafts projects",
      "Outdoor games and fitness",
      "Homework support and group lessons",
    ],
  },
];

const Services = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-slate-50" id="services">
      <div className="max-w-7xl mx-auto px-4">

        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-800 mb-6">
            Our <span className="text-blue-600">Programs</span>
          </h2>
          <p className="text-slate-600 text-lg max-w-3xl mx-auto leading-relaxed">
            At{" "}
            <span className="font-semibold text-blue-600">
              QALI Family Tree Childcare LLC
            </span>
            , we offer age-appropriate programs designed to support each
            child’s growth, development, and love of learning.
          </p>
        </div>

        {/* Programs */}
        <div className="grid md:grid-cols-3 gap-12">
          {programs.map((program, index) => (
            <div
              key={index}
              className={`bg-white rounded-3xl border ${program.border} shadow-md hover:shadow-2xl transition duration-300 p-8`}
            >
              {/* Icon */}
              <div
                className={`w-16 h-16 flex items-center justify-center rounded-2xl bg-gradient-to-br ${program.accent} text-3xl mb-6 shadow-sm`}
              >
                {program.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-slate-800 mb-5 leading-snug">
                {program.title}
              </h3>

              {/* Goals */}
              <h4 className="uppercase tracking-wide text-xs font-bold text-slate-500 mb-3">
                Developmental Goals
              </h4>
              <ul className="list-disc list-inside text-slate-600 text-sm mb-6 space-y-2 leading-relaxed">
                {program.goals.map((goal, i) => (
                  <li key={i}>{goal}</li>
                ))}
              </ul>

              {/* Activities */}
              <h4 className="uppercase tracking-wide text-xs font-bold text-slate-500 mb-3">
                Activities
              </h4>
              <ul className="list-disc list-inside text-slate-600 text-sm space-y-2 leading-relaxed">
                {program.activities.map((activity, i) => (
                  <li key={i}>{activity}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      
{/* Daily Schedule */}
<div className="mt-32">
  {/* Header */}
  <div className="text-center mb-14">
    <h3 className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-4">
      Daily <span className="text-green-600">Schedule</span>
    </h3>
    <p className="text-slate-600 text-lg max-w-2xl mx-auto">
      Our daily routine is thoughtfully structured to balance learning, play,
      rest, and care—providing children with a safe, predictable, and nurturing
      environment throughout the day.
    </p>
  </div>

  {/* Table */}
  <div className="overflow-x-auto bg-white rounded-3xl shadow-xl border border-green-100">
    <table className="w-full text-left border-collapse">
      <thead>
        <tr className="bg-gradient-to-r from-green-100 to-green-50 text-slate-700">
          <th className="px-6 py-4 text-sm font-bold uppercase tracking-wide">
            Time
          </th>
          <th className="px-6 py-4 text-sm font-bold uppercase tracking-wide">
            Activity
          </th>
          <th className="px-6 py-4 text-sm font-bold uppercase tracking-wide">
            Description
          </th>
        </tr>
      </thead>

      <tbody className="text-slate-600 text-sm">
        {[
          ["7:00 – 8:00 AM", "Arrival & Free Play", "Children arrive and engage in quiet play."],
          ["8:00 – 8:30 AM", "Breakfast", "Healthy, balanced breakfast served."],
          ["8:30 – 9:00 AM", "Morning Circle", "Songs, weather, and introductions."],
          ["9:00 – 10:00 AM", "Learning Activities", "Age-appropriate educational play."],
          ["10:00 – 10:30 AM", "Snack Time", "Light snack and hydration break."],
          ["10:30 – 11:30 AM", "Outdoor Play", "Physical activity and exploration."],
          ["11:30 AM – 12:00 PM", "Story / Circle Time", "Group reading and singing."],
          ["12:00 – 12:30 PM", "Lunch", "Nutritious family-style meal."],
          ["12:30 – 2:30 PM", "Nap / Quiet Time", "Rest for infants and quiet activities for older children."],
          ["2:30 – 3:00 PM", "Snack", "Afternoon snack and transition."],
          ["3:00 – 4:00 PM", "Creative Play", "Art, puzzles, or STEM projects."],
          ["4:00 – 5:00 PM", "Outdoor / Gross Motor", "Active games and movement."],
          ["5:00 – 6:00 PM", "Clean-Up & Departure", "Wind-down and prepare for pickup."],
        ].map(([time, activity, desc], index) => (
          <tr
            key={index}
            className="border-t border-slate-100 hover:bg-green-50/50 transition"
          >
            <td className="px-6 py-4 font-semibold text-slate-700">
              {time}
            </td>
            <td className="px-6 py-4 font-medium text-green-700">
              {activity}
            </td>
            <td className="px-6 py-4">
              {desc}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</div>



      </div>
    </section>
  );
};

export default Services;
