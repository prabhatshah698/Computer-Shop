"use client";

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

export default function ImageSlider() {
  const [index, setIndex] = useState(0);

  // ⏱ Auto Slide (every 3 sec)
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const prevSlide = () => {
    setIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <div className="relative w-full max-w-6xl mx-auto overflow-hidden rounded-xl">

      {/* Image */}
      <AnimatePresence mode="wait">
        <motion.img
          key={slides[index].image}
          src={slides[index].image}
          alt="slide"
          className="w-full h-[250px] md:h-[400px] object-cover"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        />
      </AnimatePresence>

      {/* Caption */}
      <div className="absolute bottom-4 w-full text-center text-white text-sm md:text-lg">
        {slides[index].caption}
      </div>

      {/* Left Arrow */}
      <button
        onClick={prevSlide}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-white text-2xl"
      >
        ❮
      </button>

      {/* Right Arrow */}
      <button
        onClick={nextSlide}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-white text-2xl"
      >
        ❯
      </button>

      {/* Dots */}
      <div className="absolute bottom-2 w-full flex justify-center gap-2">
        {slides.map((_, i) => (
          <div
            key={i}
            onClick={() => setIndex(i)}
            className={`w-2 h-2 rounded-full cursor-pointer ${
              i === index ? "bg-white" : "bg-gray-400"
            }`}
          />
        ))}
      </div>

      {/* Slide Count */}
      <div className="absolute top-2 left-3 text-white text-sm">
        {index + 1}/{slides.length}
      </div>
    </div>
  );
}