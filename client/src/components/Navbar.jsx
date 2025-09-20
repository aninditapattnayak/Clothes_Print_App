// src/components/Navbar.jsx
import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout as logoutAction } from "../features/auth/authSlice";
import logo from "../assets/Logo.png";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { items } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);

  const cartCount = items?.reduce((sum, it) => sum + (it.qty || 1), 0) || 0;

  const handleLogout = () => {
    dispatch(logoutAction());
    navigate("/login");
  };

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/products", label: "Products" },
    { to: "/design-uploader", label: "Upload Design" },
    ...(user?.isAdmin ? [{ to: "/admin", label: "Admin" }] : []),
  ];

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-r from-purple-600 via-pink-500 to-indigo-600 shadow-lg">
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center h-20">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <img
            src={logo}
            alt="ClothPoint"
            className="w-20 h-20 object-contain transform transition-transform duration-300 hover:scale-110"
          />
          <span className="text-2xl md:text-3xl font-extrabold text-white tracking-wide select-none">
            𝓒𝓁𝓸𝓽𝓱𝓟𝓸𝓲𝓷𝓽
          </span>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-white text-purple-700 shadow-lg"
                    : "text-white hover:bg-white/20 hover:text-white"
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          {/* Cart */}
          <Link
            to="/cart"
            className="relative p-3 rounded-full bg-white/20 text-white hover:bg-white/40 transition"
          >
            🛒
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-white text-purple-700 px-2 py-1 text-xs font-bold rounded-full shadow">
                {cartCount}
              </span>
            )}
          </Link>

          {/* User Menu */}
          {user ? (
            <div className="relative group">
              <button className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 hover:bg-white/40 transition">
                <div className="w-8 h-8 rounded-full bg-purple-700 flex items-center justify-center text-white font-semibold shadow">
                  {user.name?.[0].toUpperCase() || "U"}
                </div>
                <span className="hidden sm:inline text-white font-medium">{user.name}</span>
              </button>
              <div className="absolute right-0 mt-2 w-44 bg-white rounded-xl shadow-lg py-1 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-200">
                <Link
                  to="/profile"
                  className="block px-4 py-2 text-gray-700 hover:bg-purple-50 rounded-lg"
                >
                  Profile
                </Link>
                <Link
                  to="/orders"
                  className="block px-4 py-2 text-gray-700 hover:bg-purple-50 rounded-lg"
                >
                  Orders
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-red-600 hover:bg-red-100 rounded-lg"
                >
                  Logout
                </button>
              </div>
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-2">
              <Link
                to="/login"
                className="px-4 py-2 rounded-full text-white font-semibold hover:bg-white/20 transition"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 rounded-full bg-white text-purple-700 font-bold hover:bg-purple-50 transition"
              >
                Sign Up
              </Link>
            </div>
          )}

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden inline-flex items-center justify-center p-2 rounded-full text-white hover:bg-white/20 transition"
          >
            {mobileOpen ? "✖" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-gradient-to-b from-purple-500 to-pink-400 p-4 space-y-2 rounded-b-xl animate-slideDown">
          {navLinks.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-2 rounded-lg text-white font-semibold hover:bg-white/20 transition"
            >
              {label}
            </NavLink>
          ))}
          {!user && (
            <div className="flex flex-col mt-2 gap-2">
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="px-4 py-2 rounded-full text-white font-semibold hover:bg-white/20 transition"
              >
                Login
              </Link>
              <Link
                to="/register"
                onClick={() => setMobileOpen(false)}
                className="px-4 py-2 rounded-full bg-white text-purple-700 font-bold hover:bg-purple-50 transition"
              >
                Sign Up
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
