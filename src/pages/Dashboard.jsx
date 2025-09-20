import React, { useEffect, useState } from "react";
import Layout from "../components/Layout";

// 🌳 Tree-only fallback images
// 🌳 Tree/forest-only fallback images
const fallbackImages = [
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80", // misty forest
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80", // sunlight through trees
  "https://images.unsplash.com/photo-1465146633011-14f18c72b735?auto=format&fit=crop&w=800&q=80", // dense forest
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80", // forest canopy
  "https://images.unsplash.com/photo-1506765515384-028b60a970df?auto=format&fit=crop&w=800&q=80", // tall green trees
  "https://images.unsplash.com/photo-1523978591478-c753949ff840?auto=format&fit=crop&w=800&q=80", // forest path
  "https://images.unsplash.com/photo-1523978591478-c753949ff840?auto=format&fit=crop&w=800&q=80", // evergreen trees
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80", // foggy pine forest
];

const getRandomFallback = () =>
  fallbackImages[Math.floor(Math.random() * fallbackImages.length)];

export default function Dashboard() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("projects")) || [];
    setProjects(stored);
  }, []);

  // ✅ Stats
  const totalProjects = projects.length;
  const verifiedCredits =
    projects.filter((p) => p.status === "approved").length * 10; // Example: 10 credits per approved project
  const pendingVerifications = projects.filter((p) => p.status === "pending").length;

  return (
    <Layout>
      {/* Page Title */}
      <div className="mb-8">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-800">
          My Dashboard
        </h2>
        <p className="text-lg text-gray-600 mt-2">
          Track your projects, credits, and verification status in real-time.
        </p>
      </div>

      {/* Stats Section */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
        <div className="p-6 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl shadow-lg">
          <h3 className="text-lg font-semibold">Total Projects</h3>
          <p className="text-3xl font-extrabold mt-2">{totalProjects}</p>
        </div>
        <div className="p-6 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-2xl shadow-lg">
          <h3 className="text-lg font-semibold">Verified Credits</h3>
          <p className="text-3xl font-extrabold mt-2">{verifiedCredits}</p>
        </div>
        <div className="p-6 bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-2xl shadow-lg">
          <h3 className="text-lg font-semibold">Pending Verifications</h3>
          <p className="text-3xl font-extrabold mt-2">{pendingVerifications}</p>
        </div>
      </div>

      {/* ✅ Recent Projects Section */}
      <div>
        <h3 className="text-2xl font-bold text-gray-800 mb-6">
          Recent Projects
        </h3>
        {projects.length === 0 ? (
          <p className="text-gray-500">No projects submitted yet 🚀</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p, i) => (
              <div
                key={i}
                className="p-5 bg-white rounded-xl shadow hover:shadow-lg transition flex flex-col"
              >
                <img
                  src={p.photoURL || getRandomFallback()}
                  alt="Project"
                  onError={(e) => (e.target.src = getRandomFallback())}
                  className="w-full h-40 object-cover rounded-lg mb-3"
                />
                <h4 className="text-lg font-semibold text-gray-800">
                  {p.title}
                </h4>
                <p className="text-sm text-gray-600 mb-2">{p.description}</p>
                {p.location && (
                  <p className="text-xs text-gray-500">
                    📍 {p.location.lat}, {p.location.lng}
                  </p>
                )}
                <span
                  className={`mt-3 px-3 py-1 rounded text-sm font-medium self-start ${
                    p.status === "approved"
                      ? "bg-green-100 text-green-600"
                      : p.status === "rejected"
                      ? "bg-red-100 text-red-600"
                      : "bg-yellow-100 text-yellow-600"
                  }`}
                >
                  {p.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
