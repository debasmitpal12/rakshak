import React from "react";
import { FaUserCircle } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Navbar({ onMenuClick }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout(); // ✅ clear session
    navigate("/");  // ✅ redirect to home
  };

  return (
    <header className="flex items-center justify-between px-4 md:px-8 py-4 bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm sticky top-0 z-40">
      {/* Hamburger for mobile */}
      <button
        className="md:hidden p-2 rounded-md hover:bg-gray-100 transition"
        onClick={onMenuClick}
      >
        ☰
      </button>

      {/* Brand */}
      <h1 className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent tracking-tight">
        Rakshak
      </h1>

      {/* User/Profile */}
      {user && (
        <div className="flex items-center gap-4">
          <span className="hidden sm:inline text-base text-gray-700 font-medium">
            {user.email}
          </span>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-green-500 to-blue-500 text-white text-base font-semibold rounded-full shadow-md hover:shadow-xl hover:scale-105 transition"
          >
            <FaUserCircle size={22} /> Logout
          </button>
        </div>
      )}
    </header>
  );
}
