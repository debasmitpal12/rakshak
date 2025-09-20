import React from "react";
import { Link } from "react-router-dom";
import { FaLeaf, FaRobot, FaGlobe, FaSeedling } from "react-icons/fa";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col bg-gradient-to-br from-green-400 via-blue-500 to-indigo-600 text-white overflow-hidden">
      {/* Decorative Background Circles */}
      <div className="absolute top-20 left-10 w-40 h-40 bg-green-300/30 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-60 h-60 bg-blue-300/30 rounded-full blur-3xl animate-ping"></div>

      {/* Hero Section */}
      <div className="flex flex-col lg:flex-row items-center justify-between flex-1 px-6 lg:px-20 py-20 relative z-10">
        {/* Left Content */}
        <div className="text-center lg:text-left max-w-xl">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight drop-shadow-lg">
            🌱 Welcome to{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-green-200">
              Rakshak
            </span>
          </h1>
          <p className="text-lg md:text-xl text-white/90 mb-10 leading-relaxed">
            AI + Blockchain platform for{" "}
            <span className="font-semibold">Carbon & Biodiversity Credits</span>.
            Empowering restoration projects with{" "}
            <span className="italic">trust, transparency, and global impact</span>.
          </p>
          <div className="flex gap-4 justify-center lg:justify-start">
            <Link
              to="/login"
              className="px-8 py-3 bg-white text-green-700 font-semibold rounded-full shadow hover:scale-105 transition"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="px-8 py-3 bg-gradient-to-r from-green-500 to-blue-500 text-white font-semibold rounded-full shadow hover:scale-105 transition"
            >
              Sign Up
            </Link>
          </div>
        </div>

        {/* Right Illustration */}
        <div className="hidden lg:block relative">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3062/3062634.png"
            alt="Environment Illustration"
            className="w-[460px] h-auto drop-shadow-2xl animate-float"
          />
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-white/10 backdrop-blur-lg py-20 px-6 lg:px-20 relative z-10">
        <h2 className="text-3xl font-bold text-center mb-14">Why Rakshak?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="p-8 bg-white/20 border border-white/30 rounded-2xl shadow-lg text-center hover:scale-105 hover:shadow-xl transition">
            <FaRobot className="text-6xl mb-5 text-yellow-300 mx-auto" />
            <h3 className="text-xl font-semibold mb-3">AI Verification</h3>
            <p className="text-sm text-white/90">
              Projects undergo AI-based verification for fraud-proof monitoring and scoring.
            </p>
          </div>
          <div className="p-8 bg-white/20 border border-white/30 rounded-2xl shadow-lg text-center hover:scale-105 hover:shadow-xl transition">
            <FaLeaf className="text-6xl mb-5 text-green-300 mx-auto" />
            <h3 className="text-xl font-semibold mb-3">Biodiversity Credits</h3>
            <p className="text-sm text-white/90">
              Earn biodiversity-linked credits that go beyond carbon for true ecosystem impact.
            </p>
          </div>
          <div className="p-8 bg-white/20 border border-white/30 rounded-2xl shadow-lg text-center hover:scale-105 hover:shadow-xl transition">
            <FaGlobe className="text-6xl mb-5 text-blue-300 mx-auto" />
            <h3 className="text-xl font-semibold mb-3">Global Transparency</h3>
            <p className="text-sm text-white/90">
              Blockchain ensures your credits are transparent, tradable, and globally trusted.
            </p>
          </div>
        </div>
      </div>

      {/* Impact Section */}
      <div className="py-20 px-6 lg:px-20 relative z-10">
        <h2 className="text-3xl font-bold text-center mb-14">Our Impact</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 text-center">
          <div className="p-8 bg-white/10 rounded-2xl shadow hover:scale-105 transition">
            <FaSeedling className="text-5xl text-green-200 mx-auto mb-4" />
            <p className="text-4xl font-extrabold">500+</p>
            <p className="text-sm text-white/90">Hectares Restored</p>
          </div>
          <div className="p-8 bg-white/10 rounded-2xl shadow hover:scale-105 transition">
            <FaLeaf className="text-5xl text-green-300 mx-auto mb-4" />
            <p className="text-4xl font-extrabold">1000+</p>
            <p className="text-sm text-white/90">Carbon Credits Verified</p>
          </div>
          <div className="p-8 bg-white/10 rounded-2xl shadow hover:scale-105 transition">
            <FaGlobe className="text-5xl text-blue-200 mx-auto mb-4" />
            <p className="text-4xl font-extrabold">20+</p>
            <p className="text-sm text-white/90">Communities Empowered</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-black/40 backdrop-blur-md text-white mt-auto relative z-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-16 py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-14">
          {/* About Rakshak */}
          <div>
            <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
              🌱 Rakshak
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed">
              Rakshak is an AI + Blockchain platform ensuring transparent,
              fraud-proof monitoring of restoration projects through verified
              Carbon & Biodiversity Credits.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><Link to="/" className="hover:text-green-400">🏠 Home</Link></li>
              <li><Link to="/login" className="hover:text-green-400">🔑 Login</Link></li>
              <li><Link to="/signup" className="hover:text-green-400">📝 Sign Up</Link></li>
              <li><Link to="/dashboard" className="hover:text-green-400">📊 Dashboard</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Resources</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li><a href="#" className="hover:text-green-400">🌍 Carbon Credits</a></li>
              <li><a href="#" className="hover:text-green-400">🌿 Biodiversity</a></li>
              <li><a href="#" className="hover:text-green-400">📖 Documentation</a></li>
              <li><a href="#" className="hover:text-green-400">❓ FAQs</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Contact</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li>📍 Kolkata, India</li>
              <li>📞 +91 98765 43210</li>
              <li>📧 support@rakshak.org</li>
            </ul>
            {/* Socials */}
            <div className="flex gap-6 mt-6 text-xl">
              <a href="#" className="hover:text-green-400">🌐</a>
              <a href="#" className="hover:text-green-400">🐦</a>
              <a href="#" className="hover:text-green-400">📘</a>
              <a href="#" className="hover:text-green-400">📸</a>
            </div>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="border-t border-white/20 py-6 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} Rakshak • Built with ❤️ for a greener planet
        </div>
      </footer>
    </div>
  );
}
