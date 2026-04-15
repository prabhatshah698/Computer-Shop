"use client";

import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import { products } from "@/lib/products";

export default function Products() {
  const [search, setSearch] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [sort, setSort] = useState("");
  const [maxPrice, setMaxPrice] = useState(30000);
  const [visibleCount, setVisibleCount] = useState(6); // 🔥 SEE MORE

  const phone = "919876543210"; // replace with your number

  // Unique brands
  const brands = ["All", ...new Set(products.map((p) => p.brand))];

  // Filter
  let filtered = products.filter((p) => {
    return (
      p.name.toLowerCase().includes(search.toLowerCase()) &&
      (selectedBrand === "All" || p.brand === selectedBrand) &&
      p.price <= maxPrice
    );
  });

  // Sort
  if (sort === "low") {
    filtered = [...filtered].sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    filtered = [...filtered].sort((a, b) => b.price - a.price);
  }

  // Slice for pagination
  const visibleProducts = filtered.slice(0, visibleCount);

  // Reset filters
  const resetFilters = () => {
    setSearch("");
    setSelectedBrand("All");
    setSort("");
    setMaxPrice(30000);
    setVisibleCount(6);
  };

  return (
    <div className="p-6 md:p-10">
      
      <h1 className="text-2xl md:text-3xl font-bold mb-6 text-center">
        Our Products
      </h1>

      {/* Search */}
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full max-w-md mx-auto block mb-6 p-3 border rounded-lg"
      />

      {/* Filters */}
      <div className="max-w-5xl mx-auto mb-8 flex flex-col md:flex-row gap-4 justify-between items-center">

        {/* Brand */}
        <div className="flex flex-wrap gap-2">
          {brands.map((b, i) => (
            <button
              key={i}
              onClick={() => setSelectedBrand(b)}
              className={`px-3 py-1 rounded-full text-sm border ${
                selectedBrand === b
                  ? "bg-blue-500 text-white"
                  : "bg-white"
              }`}
            >
              {b}
            </button>
          ))}
        </div>

        {/* Sort */}
        <select
          onChange={(e) => setSort(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">Sort</option>
          <option value="low">Price: Low → High</option>
          <option value="high">Price: High → Low</option>
        </select>

        {/* Price */}
        <div className="text-sm">
          <p>Max Price: ₹{maxPrice}</p>
          <input
            type="range"
            min="1000"
            max="30000"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
          />
        </div>

        {/* Clear */}
        <button
          onClick={resetFilters}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Clear
        </button>
      </div>

      {/* Products */}
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          
          {visibleProducts.map((p) => (
            <motion.div
              key={p.id}
              whileHover={{ scale: 1.05 }}
              className="rounded-xl shadow-md bg-white/70 backdrop-blur border overflow-hidden transition duration-300 hover:shadow-xl hover:-translate-y-1 active:scale-95"
            >
              {/* Image */}
              <img
                src={p.image}
                alt={p.name}
                className="w-full h-28 md:h-36 object-contain bg-white p-2"
              />

              {/* Content */}
              <div className="p-3 text-center">
                <h2 className="text-sm md:text-base font-semibold">
                  {p.name}
                </h2>

                <p className="text-green-600 text-sm">
                  ₹{p.price}
                </p>

                <p className="text-xs text-gray-500">
                  {p.brand}
                </p>

                {/* Buttons */}
                <div className="flex gap-2 mt-2">
                  
                  {/* WhatsApp */}
                  <a
                    href={`https://wa.me/${phone}?text=Hello%20I%20am%20interested%20in%20${p.name}%20priced%20at%20₹${p.price}`}
                    target="_blank"
                    className="w-1/2"
                  >
                    <button className="w-full text-xs bg-green-500 text-white py-1 rounded">
                      WhatsApp
                    </button>
                  </a>

                  {/* View */}
                  <Link href={`/products/${p.id}`} className="w-1/2">
                    <button className="w-full text-xs bg-gradient-to-r from-blue-500 to-purple-500 text-white py-1 rounded">
                      View
                    </button>
                  </Link>

                </div>
              </div>
            </motion.div>
          ))}

        </div>

        {/* 🔥 See More / Show Less */}
        <div className="flex justify-center mt-8">
          {visibleCount < filtered.length ? (
            <button
              onClick={() => {
                setVisibleCount((prev) => prev + 4);
                window.scrollTo({
                  top: document.body.scrollHeight,
                  behavior: "smooth",
                });
              }}
              className="bg-blue-500 text-white px-6 py-2 rounded-lg shadow hover:bg-blue-600 transition"
            >
              See More
            </button>
          ) : (
            filtered.length > 6 && (
              <button
                onClick={() => setVisibleCount(6)}
                className="bg-gray-500 text-white px-6 py-2 rounded-lg shadow hover:bg-gray-600 transition"
              >
                Show Less
              </button>
            )
          )}
        </div>

      </div>

      {/* Floating WhatsApp */}
      <a
        href={`https://wa.me/${phone}`}
        target="_blank"
        className="fixed bottom-5 right-5 bg-green-500 text-white px-4 py-2 rounded-full shadow-lg hover:scale-105 transition"
      >
        Chat
      </a>

    </div>
  );
}