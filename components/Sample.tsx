"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const products = [
  {
    id: 1,
    name: "Intel Core i7",
    price: 25000,
    image: "https://i.extremetech.com/imagery/content-types/026WiHQDsNea1mcA4hV0xIk/hero-image.fit_lim.v1678673231.jpg",
  },
  {
    id: 2,
    name: "AMD Ryzen 5",
    price: 18000,
    image: "https://media.tatacroma.com/Croma%20Assets/Computers%20Peripherals/Computer%20Accessories%20and%20Tablets%20Accessories/Images/242331_lmuit9.png",
  },
  {
    id: 3,
    name: "16GB DDR4 RAM",
    price: 4000,
    image: "https://rukmini1.flixcart.com/image/1500/1500/xif0q/ram/9/j/x/ddr4-3200mhz-crucial-original-imahap4ffkc2qvnk.jpeg?q=70",
  },
  {
    id: 4,
    name: "NVIDIA RTX 3060",
    price: 32000,
    image: "https://m.media-amazon.com/images/I/71MkAl85kqL._AC_UF1000,1000_QL80_.jpg",
  },
  {
    id: 5,
    name: "512GB SSD",
    price: 3500,
    image: "https://m.media-amazon.com/images/I/61qFBbmsvKL.jpg",
  },
  {
    id: 6,
    name: "Gaming Cabinet",
    price: 5500,
    image: "https://shop.consistent.in/cdn/shop/files/59ea4df1-4b55-4fe0-87f3-ad40ea713f44.__CR0_0_970_600_PT0_SX970_V1.png?v=1763813288&width=970",
  },
];

export default function ProductsSample() {
  return (
    <div className="p-6 md:p-10">

      {/* Title */}
      <h1 className="text-2xl md:text-3xl font-bold text-center mb-8">
        Products Showcase
      </h1>

      {/* Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {products.map((p) => (
          <motion.div
            key={p.id}
            whileHover={{ scale: 1.05 }}
            className="bg-white rounded-xl shadow-md overflow-hidden border hover:shadow-xl transition"
          >
            {/* Image */}
            <img
              src={p.image}
              alt={p.name}
              className="w-full h-32 md:h-40 object-contain bg-white p-3"
            />

            {/* Content */}
            <div className="p-4 text-center">
              <h2 className="text-sm md:text-base font-semibold">
                {p.name}
              </h2>

              <p className="text-green-600 font-medium mt-1">
                ₹{p.price}
              </p>

              {/* 🔥 View Product (Dynamic Route) */}
              <Link href={`/products/${p.id}`}>
                <button className="mt-3 w-full bg-blue-500 text-white text-sm py-1.5 rounded hover:bg-blue-600 transition">
                  View Product
                </button>
              </Link>

            </div>
          </motion.div>
        ))}

      </div>

      {/* 🔥 View All Products Button */}
      <div className="flex justify-center mt-10">
        <Link href="/products">
          <button className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-2 rounded-lg shadow hover:scale-105 transition">
            View All Products
          </button>
        </Link>
      </div>

    </div>
  );
}