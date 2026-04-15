import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function ContactPage() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-blue-50 px-6 py-20 flex flex-col items-center">

      {/* Heading */}
      <div className="text-center mb-14">
        <h1 className="text-5xl font-bold tracking-tight text-gray-900">
          Contact Us
        </h1>
        <p className="text-gray-500 mt-3 text-lg">
          We’re here to help you build, repair, and upgrade your tech 🔧
        </p>
      </div>

      {/* Main Container */}
      <div className="w-full max-w-6xl grid md:grid-cols-2 gap-10">

        {/* LEFT - INFO CARDS */}
        <div className="space-y-6">

          {/* Card */}
          <div className="bg-white/70 backdrop-blur-xl border rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <div className="flex items-center gap-3 mb-2">
              <MapPin className="text-blue-600" />
              <h2 className="font-semibold text-lg">Address</h2>
            </div>
            <p className="text-gray-600">
              Computer Hub, Main Market, Your City, India
            </p>
          </div>

          <div className="bg-white/70 backdrop-blur-xl border rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <div className="flex items-center gap-3 mb-2">
              <Phone className="text-green-600" />
              <h2 className="font-semibold text-lg">Phone</h2>
            </div>
            <p className="text-gray-600">+91 9876543210</p>
          </div>

          <div className="bg-white/70 backdrop-blur-xl border rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <div className="flex items-center gap-3 mb-2">
              <Mail className="text-red-500" />
              <h2 className="font-semibold text-lg">Email</h2>
            </div>
            <p className="text-gray-600">computerhub@gmail.com</p>
          </div>

          <div className="bg-white/70 backdrop-blur-xl border rounded-2xl p-6 shadow-sm hover:shadow-md transition">
            <div className="flex items-center gap-3 mb-2">
              <Clock className="text-purple-600" />
              <h2 className="font-semibold text-lg">Opening Hours</h2>
            </div>
            <p className="text-gray-600">Mon - Sun : 10:00 AM - 09:00 PM</p>
          </div>

        </div>

        {/* RIGHT - MAP CARD */}
        {/* RIGHT - MAP CARD */}
<div className="bg-white/70 backdrop-blur-xl border rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition">

  {/* Map Header */}
  <div className="p-4 border-b flex justify-between items-center">
    <h3 className="font-semibold text-gray-800">Find Us Here</h3>

    <a
      href="https://www.google.com/maps/place/Delhi"
      target="_blank"
      className="text-sm text-blue-600 hover:underline"
    >
      Open in Maps →
    </a>
  </div>

  {/* Map */}
  <div className="h-[420px]">
    <iframe
      src="https://www.google.com/maps?q=Delhi+India&output=embed"
      className="w-full h-full"
      loading="lazy"
      allowFullScreen
    ></iframe>
  </div>
</div>

      </div>
    </section>
  );
}