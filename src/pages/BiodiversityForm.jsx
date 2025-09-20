import React, { useState } from "react";
import Layout from "../components/Layout";
import { FaLeaf, FaPaw, FaBug, FaFish, FaFeather, FaSeedling } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function BiodiversityForm() {
  const [species, setSpecies] = useState("");
  const [count, setCount] = useState("");
  const [ecosystem, setEcosystem] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const newProject = {
      id: Date.now(),
      title: `Biodiversity Survey - ${species}`,
      description: `${count} individuals observed in ${ecosystem} ecosystem.`,
      location: null, // (you can add GPS capture here if you want 📍)
      photoURL: null, // biodiversity doesn’t require an image
      status: "pending",
      type: "biodiversity",
    };

    // Save into localStorage
    const stored = JSON.parse(localStorage.getItem("projects")) || [];
    stored.unshift(newProject);
    localStorage.setItem("projects", JSON.stringify(stored));

    toast.success("🌿 Biodiversity data submitted successfully!");
    navigate("/dashboard"); // redirect to dashboard
  };

  return (
    <Layout>
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Form Section */}
        <div className="flex-1 bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-xl">
          <h2 className="text-3xl font-extrabold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent mb-6">
            Biodiversity Credit Form
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Species */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Species Observed
              </label>
              <input
                type="text"
                value={species}
                onChange={(e) => setSpecies(e.target.value)}
                placeholder="e.g. Mangroves, Tiger, Deer"
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                required
              />
            </div>

            {/* Count */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Count / Density
              </label>
              <input
                type="number"
                value={count}
                onChange={(e) => setCount(e.target.value)}
                placeholder="Enter estimated count"
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                required
              />
            </div>

            {/* Ecosystem */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Ecosystem Type
              </label>
              <select
                value={ecosystem}
                onChange={(e) => setEcosystem(e.target.value)}
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                required
              >
                <option value="">Select ecosystem</option>
                <option value="Forest">🌳 Forest</option>
                <option value="Wetland">💧 Wetland</option>
                <option value="Grassland">🌾 Grassland</option>
                <option value="Marine">🌊 Marine</option>
              </select>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-green-500 to-blue-500 text-white text-lg font-semibold rounded-lg shadow-md hover:shadow-xl hover:scale-105 transition"
            >
              Submit Biodiversity Data 🌱
            </button>
          </form>
        </div>

        {/* Info / Decorative Section */}
        <div className="flex-1 bg-gradient-to-br from-green-100 via-blue-100 to-indigo-100 p-8 rounded-2xl shadow-inner hidden lg:flex flex-col justify-between">
          <h3 className="text-2xl font-bold text-gray-800 flex items-center gap-2 mb-6">
            <FaLeaf className="text-green-600" /> Why Record Biodiversity?
          </h3>
          <p className="text-gray-700 mb-6 leading-relaxed">
            Recording biodiversity ensures accurate calculation of{" "}
            <span className="font-semibold">Biodiversity Credits</span>. These
            are linked to carbon credits, ensuring both climate and ecological
            impact are measured. 🌍
          </p>

          {/* Icon Grid */}
          <div className="grid grid-cols-3 gap-6 text-center text-gray-700">
            <div className="flex flex-col items-center">
              <FaPaw className="text-4xl text-green-600 mb-2" />
              <span>Mammals</span>
            </div>
            <div className="flex flex-col items-center">
              <FaFeather className="text-4xl text-blue-600 mb-2" />
              <span>Birds</span>
            </div>
            <div className="flex flex-col items-center">
              <FaBug className="text-4xl text-yellow-600 mb-2" />
              <span>Insects</span>
            </div>
            <div className="flex flex-col items-center">
              <FaFish className="text-4xl text-indigo-600 mb-2" />
              <span>Fish</span>
            </div>
            <div className="flex flex-col items-center">
              <FaSeedling className="text-4xl text-green-500 mb-2" />
              <span>Plants</span>
            </div>
            <div className="flex flex-col items-center">
              <FaLeaf className="text-4xl text-emerald-600 mb-2" />
              <span>Trees</span>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
