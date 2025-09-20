import React, { useState } from "react";
import Layout from "../components/Layout";
import { FaCamera, FaInfoCircle, FaMapMarkerAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext"; // ✅ import auth

export default function ProjectSubmission() {
  const { user } = useAuth(); // ✅ logged-in user
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState(null);
  const [loadingLocation, setLoadingLocation] = useState(false);
  const [file, setFile] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const navigate = useNavigate();

  // 📍 Capture location
  const getLocation = () => {
    if (!navigator.geolocation) {
      toast.error("❌ Geolocation not supported by your browser.");
      return;
    }
    setLoadingLocation(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({
          lat: pos.coords.latitude.toFixed(6),
          lng: pos.coords.longitude.toFixed(6),
        });
        setLoadingLocation(false);
      },
      (err) => {
        toast.error("⚠️ Failed to get location: " + err.message);
        setLoadingLocation(false);
      }
    );
  };

  // 🚀 Submit project
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !description || !location || !file) {
      toast.error("⚠️ Please fill all fields and capture location/photo!");
      return;
    }

    setSubmitting(true);
    try {
      const newProject = {
        id: Date.now(),
        title,
        description,
        location,
        photoURL: file ? URL.createObjectURL(file) : null,
        status: "pending",
        createdAt: new Date().toISOString(),
        user: user ? user.email : "guest", // ✅ attach user
      };

      const existing = JSON.parse(localStorage.getItem("projects")) || [];
      existing.unshift(newProject);
      localStorage.setItem("projects", JSON.stringify(existing));

      // Trigger update in other tabs/pages
      window.dispatchEvent(new Event("storage"));

      toast.success("✅ Project submitted successfully!");
      navigate("/"); // 🚀 Redirect to homepage
    } catch (err) {
      console.error("🔥 Error:", err);
      toast.error("❌ Failed to submit project");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout>
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Form Section */}
        <div className="flex-1 bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-xl">
          <h2 className="text-3xl font-extrabold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent mb-6">
            Submit New Project
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Project Title
              </label>
              <input
                type="text"
                placeholder="Enter project title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                required
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Description
              </label>
              <textarea
                placeholder="Write about your project..."
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                required
              ></textarea>
            </div>

            {/* File Upload */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Upload Geo-tagged Photo
              </label>
              <div className="flex items-center justify-center w-full">
                <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100 transition">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <FaCamera className="text-green-600 text-3xl mb-2" />
                    <p className="text-sm text-gray-500">
                      <span className="font-semibold">Click to upload</span> or drag & drop
                    </p>
                    <p className="text-xs text-gray-400">PNG, JPG (max 10MB)</p>
                  </div>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => setFile(e.target.files[0])}
                    required
                  />
                </label>
              </div>
              {file && (
                <p className="mt-2 text-sm text-gray-600">
                  📷 Selected: <span className="font-semibold">{file.name}</span>
                </p>
              )}
            </div>

            {/* Location Capture */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Capture Location
              </label>
              <button
                type="button"
                onClick={getLocation}
                className="flex items-center gap-2 px-5 py-3 bg-gradient-to-r from-green-500 to-blue-500 text-white rounded-lg shadow hover:scale-105 transition"
              >
                <FaMapMarkerAlt />{" "}
                {loadingLocation ? "Capturing..." : "Capture My Location"}
              </button>
              {location && (
                <p className="mt-2 text-sm text-gray-600">
                  📍 Latitude: <span className="font-semibold">{location.lat}</span>, Longitude:{" "}
                  <span className="font-semibold">{location.lng}</span>
                </p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={submitting}
              className={`w-full py-3 text-lg font-semibold rounded-lg shadow-md hover:shadow-xl transition ${
                submitting
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-gradient-to-r from-green-500 to-blue-500 text-white hover:scale-105"
              }`}
            >
              {submitting ? "Submitting..." : "Submit Project 🚀"}
            </button>
          </form>
        </div>

        {/* Info Section */}
        <div className="flex-1 bg-gradient-to-br from-green-100 via-blue-100 to-indigo-100 p-8 rounded-2xl shadow-inner hidden lg:block">
          <h3 className="text-2xl font-bold text-gray-800 flex items-center gap-2 mb-4">
            <FaInfoCircle className="text-green-600" /> Guidelines
          </h3>
          <ul className="space-y-3 text-gray-700">
            <li>✅ Upload clear <b>geo-tagged photos</b> of the site.</li>
            <li>✅ Provide accurate <b>project description</b>.</li>
            <li>✅ Click <b>Capture My Location</b> to auto-fetch GPS.</li>
            <li>✅ After submission, you’ll receive a <b>temporary token</b>.</li>
          </ul>
        </div>
      </div>
    </Layout>
  );
}
