"use client";

import Sample from "@/components/Sample"
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    caption: "High Performance PCs",
  },
  {
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475",
    caption: "Latest Computer Parts",
  },
  {
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
    caption: "Professional Repair Services",
  },
  {
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    caption: "Build Your Dream Setup",
  },
];

export default function Home() {
  const [index, setIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  // Auto slide (pause on hover)
  useEffect(() => {
    if (isHovered) return;

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [isHovered]);

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <div>

      {/* 🔥 SLIDER + HERO */}
      <div
        className="relative w-full overflow-hidden h-[300px] md:h-[450px]"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >

        {/* Slider */}
        <AnimatePresence mode="wait">
          <motion.img
            key={slides[index].image}
            src={slides[index].image}
            alt="slide"
            className="w-full h-full object-cover absolute top-0 left-0"
            initial={{ x: "100%" }}
            animate={{ x: "0%" }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.6 }}
          />
        </AnimatePresence>

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* HERO CONTENT */}
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center text-white px-4">
          
          <motion.h1
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl md:text-5xl font-bold mb-4"
          >
            Your Trusted Computer Shop 💻
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-sm md:text-lg mb-6"
          >
            Buy Parts | Repair Systems | Build Custom PCs
          </motion.p>

          <Link href="/products">
            <motion.button
              whileHover={{ scale: 1.1 }}
              className="bg-white text-black px-6 py-2 rounded-lg font-semibold shadow"
            >
              Explore Products
            </motion.button>
          </Link>
        </div>

        {/* Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-white text-2xl bg-black/40 px-2 rounded"
        >
          ❮
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-white text-2xl bg-black/40 px-2 rounded"
        >
          ❯
        </button>

        {/* Dots */}
        <div className="absolute bottom-3 w-full flex justify-center gap-2">
          {slides.map((_, i) => (
            <div
              key={i}
              onClick={() => setIndex(i)}
              className={`w-2.5 h-2.5 rounded-full cursor-pointer ${
                i === index ? "bg-white" : "bg-gray-400"
              }`}
            />
          ))}
        </div>

        {/* Counter */}
        <div className="absolute top-2 left-3 text-white text-sm bg-black/40 px-2 rounded">
          {index + 1}/{slides.length}
        </div>

      </div>

      {/* SERVICES */}
      <section className="py-16 px-6">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">
          Our Services
        </h2>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          
          <div className="p-6 border rounded-xl text-center hover:bg-gray-50">
            <h3 className="font-semibold">Laptop Repair</h3>
          </div>

          <div className="p-6 border rounded-xl text-center hover:bg-gray-50">
            <h3 className="font-semibold">Desktop Assembly</h3>
          </div>

          <div className="p-6 border rounded-xl text-center hover:bg-gray-50">
            <h3 className="font-semibold">Parts Replacement</h3>
          </div>

        </div>
      </section>
      <Sample/>

      {/* FEATURES */}
      <section className="py-16 px-6 bg-gray-100">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">
          Why Choose Us
        </h2>

        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          
          <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg text-center">
            <h3 className="font-semibold text-lg mb-2">💻 Quality Products</h3>
            <p className="text-sm text-gray-600">
              Latest computer parts from trusted brands.
            </p>
          </div>

          <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg text-center">
            <h3 className="font-semibold text-lg mb-2">🛠 Repair Services</h3>
            <p className="text-sm text-gray-600">
              Fast and reliable repair for all systems.
            </p>
          </div>

          <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg text-center">
            <h3 className="font-semibold text-lg mb-2">⚡ Custom Builds</h3>
            <p className="text-sm text-gray-600">
              Build your dream PC with expert help.
            </p>
          </div>

        </div>
      </section>

      {/* CTA */}
      {/* <section className="bg-gray-900 text-white text-center py-12">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">
          Need Help Choosing?
        </h2>

        <p className="mb-6 text-sm md:text-base">
          Chat with us on WhatsApp for instant support
        </p>

        <a
          href="https://wa.me/919876543210"
          target="_blank"
          className="bg-green-500 px-6 py-2 rounded-lg font-semibold"
        >
          Chat on WhatsApp
        </a>
      </section> */}
    </div>
  );
}