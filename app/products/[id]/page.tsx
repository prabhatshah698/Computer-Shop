"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { products } from "@/lib/products";

export default function ProductDetail() {
  const params = useParams();
  const id = Number(params.id);

  const product = products.find((p) => p.id === id);

  const phone = "919876543210";

  if (!product) {
    return <p className="p-10 text-center">Product not found</p>;
  }

  return (
    <div className="p-6 md:p-10 max-w-6xl mx-auto">

      <div className="grid md:grid-cols-2 gap-10 items-center">
        
        {/* IMAGE */}
        <div className="bg-white rounded-xl shadow p-6">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-64 md:h-80 object-contain"
          />
        </div>

        {/* DETAILS */}
        <div>
          <h1 className="text-2xl md:text-4xl font-bold">
            {product.name}
          </h1>

          {/* Brand */}
          <p className="text-gray-500 mt-1">
            Brand: {product.brand || "Generic"}
          </p>

          {/* Price */}
          <p className="text-green-600 text-2xl font-semibold mt-3">
            ₹{product.price}
          </p>

          {/* Rating */}
          <p className="text-yellow-500 mt-2">
            ⭐⭐⭐⭐☆ (4.5)
          </p>

          {/* Description */}
          <p className="mt-4 text-gray-600 leading-relaxed">
            This high-performance component is designed to deliver excellent speed,
            reliability, and efficiency. Perfect for gaming, professional work,
            and everyday computing needs.
          </p>

          {/* FEATURES */}
          <ul className="mt-4 text-sm text-gray-600 space-y-1">
            <li>✔ High Performance</li>
            <li>✔ Energy Efficient</li>
            <li>✔ Durable Build Quality</li>
            <li>✔ Compatible with Latest Systems</li>
          </ul>

          {/* BUTTONS */}
          <div className="flex flex-wrap gap-4 mt-6">
            
            <button className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-2 rounded-lg">
              Add to Cart
            </button>

            <a
              href={`https://wa.me/${phone}?text=I am interested in ${product.name}`}
              target="_blank"
              className="bg-green-500 text-white px-6 py-2 rounded-lg"
            >
              WhatsApp
            </a>

          </div>
        </div>
      </div>

      {/* SPECIFICATIONS */}
      <div className="mt-12 bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-4">
          Specifications
        </h2>

        <div className="grid sm:grid-cols-2 gap-4 text-sm text-gray-600">
          <p><strong>Brand:</strong> {product.brand || "Generic"}</p>
          <p><strong>Category:</strong> Computer Component</p>
          <p><strong>Warranty:</strong> 1 Year</p>
          <p><strong>Availability:</strong> In Stock</p>
        </div>
      </div>

      {/* RELATED PRODUCTS */}
<div className="mt-12">
  <h2 className="text-xl font-semibold mb-6">
    Related Products
  </h2>

  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
    {products
      .filter((p) => p.id !== product.id) // current product remove
      .slice(0, 4)
      .map((p) => (
        
        <Link key={p.id} href={`/products/${p.id}`}>
          <div className="border rounded-lg p-3 text-center hover:shadow-lg transition cursor-pointer group">
            
            {/* Image */}
            <img
              src={p.image}
              alt={p.name}
              className="h-24 mx-auto object-contain group-hover:scale-105 transition"
            />

            {/* Name */}
            <p className="text-sm mt-2 group-hover:text-blue-500">
              {p.name}
            </p>

            {/* Price */}
            <p className="text-green-600 text-sm">
              ₹{p.price}
            </p>

          </div>
        </Link>

      ))}
  </div>
</div>

    </div>
  );
}