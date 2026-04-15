"use client";

import { motion } from "framer-motion";

const services = [
  {
    title: "Computer Repair",
    desc: "Fix hardware & software issues",
    icon: "🖥️",
  },
  {
    title: "Laptop Repair",
    desc: "Screen, battery & motherboard repair",
    icon: "💻",
  },
  {
    title: "Custom PC Build",
    desc: "Build gaming & office PCs",
    icon: "⚡",
  },
];

export default function Services() {
  return (
    <div className="p-6 md:p-10 bg-gray-50 min-h-screen">

      {/* Heading */}
      <h1 className="text-2xl md:text-4xl font-bold text-center mb-10">
        Our Services
      </h1>

      {/* Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

        {services.map((s, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="bg-white p-6 rounded-2xl shadow-md border hover:shadow-xl transition duration-300 text-center group"
          >
            {/* Icon */}
            <div className="text-4xl mb-4 group-hover:scale-110 transition">
              {s.icon}
            </div>

            {/* Title */}
            <h2 className="text-lg md:text-xl font-semibold mb-2">
              {s.title}
            </h2>

            {/* Description */}
            <p className="text-sm text-gray-600">
              {s.desc}
            </p>

            {/* Button */}
            <button className="mt-4 px-4 py-2 text-sm bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg hover:opacity-90 transition">
              Learn More
            </button>
          </motion.div>
        ))}

      </div>

    </div>
  );
}