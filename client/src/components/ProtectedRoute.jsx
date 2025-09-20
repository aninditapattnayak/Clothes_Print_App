// src/components/ProtectedRoute.jsx
import React from "react";
import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router-dom";
import Loader from "./Loader";

export default function ProtectedRoute({ adminOnly = false }) {
  const { user, loading } = useSelector((state) => state.auth);

  // Show full-screen loader while checking auth
  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen w-screen bg-gradient-to-br from-purple-200 via-pink-200 to-white">
        <Loader fullScreen />
      </div>
    );
  }

  // Redirect to login if not authenticated
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Redirect non-admin users from admin-only routes
  if (adminOnly && !user.isAdmin) {
    return <Navigate to="/" replace />;
  }

  // Authenticated user can access the route
  return <Outlet />;
}
