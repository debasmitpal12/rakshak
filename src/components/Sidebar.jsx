import React from "react";
import { Link, useLocation } from "react-router-dom";
import {
  FaHome,
  FaPlusCircle,
  FaLeaf,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaFolderOpen,
} from "react-icons/fa";

const links = [
  { to: "/dashboard", icon: <FaHome />, label: "Home" },
  { to: "/submit", icon: <FaPlusCircle />, label: "Submit Project" },
  { to: "/my-projects", icon: <FaFolderOpen />, label: "My Projects" }, // ✅ new
  { to: "/biodiversity", icon: <FaLeaf />, label: "Biodiversity" },
  { to: "/tracker", icon: <FaMapMarkerAlt />, label: "Tracker" },
  { to: "/verification", icon: <FaCheckCircle />, label: "Verification" },
];

export default function Sidebar({ isOpen, onClose }) {
  const { pathname } = useLocation();

  return (
    <>
      {/* Overlay for mobile */}
      <div
        className={`fixed inset-0 bg-black/40 z-40 md:hidden ${
          isOpen ? "block" : "hidden"
        }`}
        onClick={onClose}
      />

      <aside
        className={`fixed md:static top-0 left-0 h-screen w-64 bg-gradient-to-b from-green-700 via-green-600 to-blue-700 text-white shadow-xl z-50 transform transition-transform duration-300
        ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        {/* Sidebar header */}
        <div className="p-6 border-b border-white/20">
          <h2 className="text-2xl font-extrabold">🌱 Rakshak</h2>
          <p className="text-sm text-white/80">Guardian Dashboard</p>
        </div>

        {/* Nav links */}
        <nav className="p-4 space-y-2">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={onClose}
              className={`flex items-center gap-4 px-5 py-3 rounded-lg text-base md:text-lg font-medium transition-all duration-200 ${
                pathname === link.to
                  ? "bg-white text-green-700 shadow-md"
                  : "hover:bg-white/10 hover:translate-x-1"
              }`}
            >
              {link.icon} <span>{link.label}</span>
            </Link>
          ))}
        </nav>
      </aside>
    </>
  );
}
