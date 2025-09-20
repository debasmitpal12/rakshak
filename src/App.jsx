import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import ProjectSubmission from "./pages/ProjectSubmission";
import BiodiversityForm from "./pages/BiodiversityForm";
import LocationTracker from "./pages/LocationTracker";
import AIVerification from "./pages/AIVerification";
import MyProjects from "./pages/MyProjects"; // ✅ new page
import { useAuth } from "./context/AuthContext";
import MobileNav from "./components/MobileNav";

// Protected Route wrapper
function PrivateRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" />;
}

export default function App() {
  return (
    <div className="pb-16 lg:pb-0">
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/submit"
          element={
            <PrivateRoute>
              <ProjectSubmission />
            </PrivateRoute>
          }
        />
        <Route
          path="/biodiversity"
          element={
            <PrivateRoute>
              <BiodiversityForm />
            </PrivateRoute>
          }
        />
        <Route
          path="/tracker"
          element={
            <PrivateRoute>
              <LocationTracker />
            </PrivateRoute>
          }
        />
        <Route
          path="/verification"
          element={
            <PrivateRoute>
              <AIVerification />
            </PrivateRoute>
          }
        />
        <Route
          path="/my-projects"
          element={
            <PrivateRoute>
              <MyProjects />
            </PrivateRoute>
          }
        />
      </Routes>

      {/* ✅ Sticky Mobile Navigation */}
      <MobileNav />
    </div>
  );
}
