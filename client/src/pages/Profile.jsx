// src/pages/Profile.jsx
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateUserProfile, getUserProfile } from "../features/auth/authSlice";
import Loader from "../components/Loader";
import { Link } from "react-router-dom";

const Profile = () => {
  const dispatch = useDispatch();
  const { user, isLoading, isError, message } = useSelector((state) => state.auth);

  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  useEffect(() => {
    if (!user) {
      dispatch(getUserProfile());
    }
  }, [dispatch, user]);

  const submitHandler = (e) => {
    e.preventDefault();
    if (password && password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }
    dispatch(updateUserProfile({ name, email, password }));
  };

  if (isLoading) return <Loader fullScreen />;

  if (isError) {
    return (
      <div className="p-6 text-center text-red-500">{message || "Error loading profile"}</div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-white py-10 px-4">
      <h1 className="text-4xl font-extrabold mb-10 text-center text-gray-800">My Profile</h1>

      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Profile Update Form */}
        <div className="bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-xl transition hover:shadow-2xl">
          <h2 className="text-2xl font-semibold mb-6 text-gray-800">Update Profile</h2>
          <form onSubmit={submitHandler} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-5 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-pink-500 transition"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-5 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-pink-500 transition"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Leave blank to keep current password"
                className="w-full rounded-xl border border-gray-300 px-5 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-pink-500 transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-5 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-pink-500 transition"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold rounded-xl shadow-lg hover:from-purple-500 hover:to-pink-500 transition-all"
            >
              Update Profile
            </button>
          </form>
        </div>

        {/* Quick Links */}
        <div className="bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-xl transition hover:shadow-2xl">
          <h2 className="text-2xl font-semibold mb-6 text-gray-800">Quick Links</h2>
          <ul className="space-y-4">
            <li>
              <Link to="/order-history" className="text-pink-500 hover:underline font-medium">
                View Order History
              </Link>
            </li>
            <li>
              <Link to="/design-uploader" className="text-pink-500 hover:underline font-medium">
                Upload New Design
              </Link>
            </li>
            <li>
              <Link to="/cart" className="text-pink-500 hover:underline font-medium">
                View Cart
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Profile;
