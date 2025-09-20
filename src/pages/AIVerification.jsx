import React from "react";
import Layout from "../components/Layout";
import { FaCheckCircle, FaClock, FaTimesCircle, FaRobot } from "react-icons/fa";

export default function AIVerification() {
  const projects = [
    { id: 1, name: "Mangrove Plantation", status: "verified", score: 92 },
    { id: 2, name: "Wetland Restoration", status: "pending", score: 70 },
    { id: 3, name: "Soil Carbon Project", status: "rejected", score: 45 },
  ];

  return (
    <Layout>
      {/* Page Header */}
      <div className="mb-8">
        <h2 className="text-3xl md:text-4xl font-extrabold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent flex items-center gap-2">
          <FaRobot /> AI Verification
        </h2>
        <p className="text-lg text-gray-600 mt-2">
          Review your project verification scores and statuses powered by AI.
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10">
        <div className="p-6 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl shadow-lg">
          <h3 className="text-lg font-semibold">Verified Projects</h3>
          <p className="text-4xl font-extrabold mt-2">7</p>
        </div>
        <div className="p-6 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-2xl shadow-lg">
          <h3 className="text-lg font-semibold">Pending Projects</h3>
          <p className="text-4xl font-extrabold mt-2">3</p>
        </div>
        <div className="p-6 bg-gradient-to-r from-red-400 to-pink-600 text-white rounded-2xl shadow-lg">
          <h3 className="text-lg font-semibold">Rejected Projects</h3>
          <p className="text-4xl font-extrabold mt-2">2</p>
        </div>
      </div>

      {/* Project Verification List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((proj) => (
          <div
            key={proj.id}
            className="p-6 bg-white rounded-2xl shadow-md hover:shadow-xl transition"
          >
            <h3 className="font-bold text-xl text-gray-800">{proj.name}</h3>
            <p className="text-sm text-gray-500 mt-1">
              AI Verification Score:{" "}
              <span className="font-semibold">{proj.score}%</span>
            </p>

            {/* Status Badge */}
            <div className="mt-4">
              {proj.status === "verified" && (
                <span className="inline-flex items-center gap-1 px-3 py-1 text-sm font-medium rounded-full bg-green-100 text-green-700">
                  <FaCheckCircle /> Verified
                </span>
              )}
              {proj.status === "pending" && (
                <span className="inline-flex items-center gap-1 px-3 py-1 text-sm font-medium rounded-full bg-yellow-100 text-yellow-700 animate-pulse">
                  <FaClock /> Pending
                </span>
              )}
              {proj.status === "rejected" && (
                <span className="inline-flex items-center gap-1 px-3 py-1 text-sm font-medium rounded-full bg-red-100 text-red-700">
                  <FaTimesCircle /> Rejected
                </span>
              )}
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-3 mt-4">
              <div
                className={`h-3 rounded-full transition-all ${
                  proj.score >= 80
                    ? "bg-green-500"
                    : proj.score >= 60
                    ? "bg-yellow-500"
                    : "bg-red-500"
                }`}
                style={{ width: `${proj.score}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </Layout>
  );
}
