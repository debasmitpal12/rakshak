import React, { useEffect, useState } from "react";
import Layout from "../components/Layout";
import { useAuth } from "../context/AuthContext";
import { FaMapMarkerAlt, FaTrash } from "react-icons/fa";

export default function MyProjects() {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);

  // 🌱 Fallback images
  const fallbackImages = [
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80", // dense forest
  "https://images.unsplash.com/photo-1501785888041-55b2d63be1d5?auto=format&fit=crop&w=800&q=80", // green jungle
  "https://images.unsplash.com/photo-1501785888041-19a58f82c076?auto=format&fit=crop&w=800&q=80", // forest sunlight
  "https://images.unsplash.com/photo-1465146633011-14f18c72b735?auto=format&fit=crop&w=800&q=80", // forest pathway
  "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=800&q=80", // trees in mist
  "https://images.unsplash.com/photo-1501785888041-2bcefb5db6a3?auto=format&fit=crop&w=800&q=80", // tall green trees
];
  const getRandomFallback = () =>
    fallbackImages[Math.floor(Math.random() * fallbackImages.length)];

  useEffect(() => {
    const fetchProjects = () => {
      const stored = JSON.parse(localStorage.getItem("projects")) || [];
      if (user) {
        setProjects(stored.filter((p) => p.user === user.email));
      }
    };

    fetchProjects();
    window.addEventListener("storage", fetchProjects);

    return () => window.removeEventListener("storage", fetchProjects);
  }, [user]);

  // 🗑️ Delete project
  const handleDelete = (id) => {
    if (window.confirm("⚠️ Are you sure you want to delete this project?")) {
      const stored = JSON.parse(localStorage.getItem("projects")) || [];
      const updated = stored.filter((p) => p.id !== id);
      localStorage.setItem("projects", JSON.stringify(updated));

      setProjects(updated.filter((p) => p.user === user.email));
    }
  };

  return (
    <Layout>
      <h2 className="text-4xl font-extrabold mb-10 bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
        📂 My Projects
      </h2>

      {projects.length === 0 ? (
        <div className="text-center text-gray-400 py-20 text-lg">
          🚀 No projects yet. Start by submitting one!
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((p) => (
            <div
              key={p.id}
              className="relative group bg-gradient-to-br from-green-900/80 via-blue-900/80 to-indigo-900/80 backdrop-blur-lg rounded-2xl shadow-lg p-6 hover:scale-[1.03] hover:shadow-2xl transition-all duration-300"
            >
              {/* Project Image with fallback */}
              <img
                src={p.photoURL || getRandomFallback()}
                alt="Project"
                onError={(e) => (e.target.src = getRandomFallback())}
                className="w-full h-48 object-cover rounded-xl mb-4 border border-white/20 group-hover:border-green-400 transition"
              />

              {/* Project Info */}
              <h3 className="text-xl font-bold text-white mb-2">{p.title}</h3>
              <p className="text-sm text-gray-300 line-clamp-3">{p.description}</p>

              {/* Location */}
              {p.location && (
                <p className="text-xs text-gray-400 flex items-center gap-1 mt-3">
                  <FaMapMarkerAlt className="text-green-400" />
                  {p.location.lat}, {p.location.lng}
                </p>
              )}

              {/* Status Badge */}
              <span
                className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-semibold shadow-md ${
                  p.status === "approved"
                    ? "bg-green-500 text-white"
                    : p.status === "rejected"
                    ? "bg-red-500 text-white"
                    : "bg-yellow-400 text-black"
                }`}
              >
                {p.status}
              </span>

              {/* 🗑️ Delete Button */}
              <button
                onClick={() => handleDelete(p.id)}
                className="mt-4 flex items-center gap-2 px-4 py-2 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700 transition"
              >
                <FaTrash /> Delete
              </button>

              {/* Glow Effect */}
              <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-green-400/60 transition-all duration-300 pointer-events-none"></div>
            </div>
          ))}
        </div>
      )}
    </Layout>
  );
}
