import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FaHome, FaTachometerAlt, FaMapMarkerAlt, FaRobot } from "react-icons/fa";

export default function MobileNav() {
  const { pathname } = useLocation();

  const links = [
    { to: "/", icon: <FaHome />, label: "Home" },
    { to: "/dashboard", icon: <FaTachometerAlt />, label: "Dashboard" },
    { to: "/tracker", icon: <FaMapMarkerAlt />, label: "Tracker" },
    { to: "/verification", icon: <FaRobot />, label: "Verify" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white shadow-lg border-t border-gray-200 flex justify-around items-center py-2 z-50 lg:hidden">
      {links.map((link) => (
        <Link
          key={link.to}
          to={link.to}
          className={`flex flex-col items-center text-xs font-medium transition ${
            pathname === link.to ? "text-green-600" : "text-gray-500 hover:text-green-500"
          }`}
        >
          <div className="text-lg">{link.icon}</div>
          <span>{link.label}</span>
        </Link>
      ))}
    </nav>
  );
}
