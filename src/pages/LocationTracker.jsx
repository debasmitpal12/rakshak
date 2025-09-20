import React, { useState } from "react";
import Layout from "../components/Layout";
import { FaMapMarkerAlt, FaCheckCircle, FaClock } from "react-icons/fa";
import MapView from "../components/MapView";

export default function LocationTracker() {
  const [locations] = useState([
    { id: 1, name: "Mangrove Plantation", status: "verified", coords: "22.5726, 88.3639" },
    { id: 2, name: "Wetland Restoration", status: "pending", coords: "21.1702, 72.8311" },
    { id: 3, name: "Soil Carbon Project", status: "verified", coords: "19.0760, 72.8777" },
  ]);

  return (
    <Layout>
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Map Section */}
        <div className="flex-1 bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="h-96 lg:h-[600px] w-full">
            <MapView />
          </div>
        </div>

        {/* Stats + Recent Locations */}
        <div className="lg:w-80 flex flex-col gap-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-3 lg:grid-cols-1 gap-4">
            <div className="p-5 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-xl shadow-lg">
              <h3 className="text-sm font-medium">Projects Tracked</h3>
              <p className="text-2xl font-extrabold mt-1">12</p>
            </div>
            <div className="p-5 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl shadow-lg">
              <h3 className="text-sm font-medium">Verified</h3>
              <p className="text-2xl font-extrabold mt-1">7</p>
            </div>
            <div className="p-5 bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-xl shadow-lg">
              <h3 className="text-sm font-medium">Pending</h3>
              <p className="text-2xl font-extrabold mt-1">5</p>
            </div>
          </div>

          {/* Recent Locations */}
          <div className="bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-lg flex-1">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Recent Locations</h3>
            <ul className="space-y-4">
              {locations.map((loc) => (
                <li
                  key={loc.id}
                  className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
                >
                  <FaMapMarkerAlt
                    className={`mt-1 ${
                      loc.status === "verified"
                        ? "text-green-600"
                        : "text-yellow-500"
                    }`}
                  />
                  <div>
                    <h4 className="font-semibold text-gray-800">{loc.name}</h4>
                    <p className="text-sm text-gray-500">📍 {loc.coords}</p>
                    <span
                      className={`inline-flex items-center text-xs font-medium mt-1 px-2 py-1 rounded-full ${
                        loc.status === "verified"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {loc.status === "verified" ? (
                        <FaCheckCircle className="mr-1" />
                      ) : (
                        <FaClock className="mr-1" />
                      )}
                      {loc.status.charAt(0).toUpperCase() + loc.status.slice(1)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Layout>
  );
}
