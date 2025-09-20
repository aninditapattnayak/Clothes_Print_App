// src/pages/Login.jsx
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { login, reset } from "../features/auth/authSlice";
import Loader from "../components/Loader";
import logo from "../assets/Logo.png"; // Use your ClothPoint logo

const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const { email, password } = formData;

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const { user, isLoading, isError, isSuccess, message } = useSelector(
    (state) => state.auth
  );

  const from = location.state?.from?.pathname || "/";

  useEffect(() => {
    if (isSuccess || user) {
      navigate(from, { replace: true });
    }
    return () => {
      dispatch(reset());
    };
  }, [isSuccess, user, navigate, from, dispatch]);

  const onChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) return;
    dispatch(login({ email, password }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-100 via-pink-100 to-white px-4">
      <div className="w-full max-w-md bg-white/90 backdrop-blur-md shadow-xl rounded-2xl p-8">
        {/* Logo & Title */}
        <div className="flex flex-col items-center mb-6">
          <img src={logo} alt="ClothPoint" className="w-32 h-20 mb-3 animate-pulse" />
          <h1 className="text-3xl font-extrabold text-gray-800 tracking-tight">
            ClothPoint
          </h1>
          <p className="text-gray-500 text-sm mt-1 text-center">
            Sign in to explore your favorite custom cloth designs
          </p>
        </div>

        {/* Error Message */}
        {isError && (
          <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg p-2 text-center">
            {message}
          </div>
        )}

        {/* Form */}
        <form onSubmit={onSubmit} className="space-y-5">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={email}
              onChange={onChange}
              placeholder="you@example.com"
              className="mt-2 block w-full px-5 py-3 rounded-xl border border-gray-300 shadow-sm focus:border-pink-500 focus:ring-2 focus:ring-pink-400 text-gray-700 placeholder-gray-400 sm:text-sm transition-all"
              required
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              value={password}
              onChange={onChange}
              placeholder="••••••••"
              className="mt-2 block w-full px-5 py-3 rounded-xl border border-gray-300 shadow-sm focus:border-pink-500 focus:ring-2 focus:ring-pink-400 text-gray-700 placeholder-gray-400 sm:text-sm transition-all"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex justify-center items-center px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-purple-500 hover:to-pink-500 text-white font-bold rounded-xl shadow-lg transition-all disabled:opacity-70"
          >
            {isLoading ? <Loader size="sm" /> : "Sign In"}
          </button>
        </form>

        {/* Links */}
        <div className="mt-6 text-center space-y-2">
          <p className="text-sm text-gray-600">
            Don’t have an account?{" "}
            <Link
              to="/register"
              className="font-medium text-pink-500 hover:text-pink-600"
            >
              Sign Up
            </Link>
          </p>
          <Link
            to="/forgot-password"
            className="block text-sm text-pink-500 hover:text-pink-600"
          >
            Forgot your password?
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
