// src/pages/Register.jsx
import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { register, reset } from "../features/auth/authSlice";
import Loader from "../components/Loader";
import logo from "../assets/Logo.png"; // ClothPoint logo

const Register = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    password2: "",
  });

  const { name, email, password, password2 } = formData;

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user, isLoading, isError, isSuccess, message } = useSelector(
    (state) => state.auth
  );

  useEffect(() => {
    if (isSuccess || user) {
      navigate("/");
    }
    return () => dispatch(reset());
  }, [isSuccess, user, navigate, dispatch]);

  const onChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !password.trim() || !password2.trim()) return;
    if (password !== password2) {
      alert("Passwords do not match");
      return;
    }
    dispatch(register({ name, email, password }));
  };

  return (
    <div className="min-h-screen flex items-start justify-center bg-gradient-to-br from-purple-100 via-pink-100 to-white px-4 pt-10 pb-10">
  <div className="w-full max-w-md bg-white/90 backdrop-blur-md shadow-xl rounded-2xl p-10">
    {/* Logo & Title */}
    <div className="flex flex-col items-center mb-8">
      <img src={logo} alt="ClothPoint" className="w-32 h-20 mb-4 animate-pulse" />
      <h1 className="text-3xl font-extrabold text-gray-800 tracking-tight">
        Create Account
      </h1>
      <p className="text-gray-500 text-sm mt-1 text-center">
        Join ClothPoint and start creating your custom styles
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
      {/* Name */}
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700">
          Full Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          value={name}
          onChange={onChange}
          placeholder="John Doe"
          className="mt-2 block w-full px-5 py-3 rounded-xl border border-gray-300 shadow-sm focus:border-pink-500 focus:ring-2 focus:ring-pink-400 text-gray-700 placeholder-gray-400 sm:text-sm transition-all"
          required
        />
      </div>

      {/* Email */}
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

      {/* Password */}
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

      {/* Confirm Password */}
      <div>
        <label htmlFor="password2" className="block text-sm font-medium text-gray-700">
          Confirm Password
        </label>
        <input
          id="password2"
          name="password2"
          type="password"
          value={password2}
          onChange={onChange}
          placeholder="••••••••"
          className="mt-2 block w-full px-5 py-3 rounded-xl border border-gray-300 shadow-sm focus:border-pink-500 focus:ring-2 focus:ring-pink-400 text-gray-700 placeholder-gray-400 sm:text-sm transition-all"
          required
        />
      </div>

      {/* Submit Button */}
      <div className="mt-6">
        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex justify-center items-center px-6 py-4 bg-gradient-to-r from-pink-500 to-purple-500 hover:from-purple-500 hover:to-pink-500 text-white font-bold rounded-xl shadow-lg transition-all disabled:opacity-70"
        >
          {isLoading ? <Loader size="sm" /> : "Sign Up"}
        </button>
      </div>
    </form>

    {/* Links */}
    <div className="mt-6 text-center space-y-2">
      <p className="text-sm text-gray-600">
        Already have an account?{" "}
        <Link
          to="/login"
          className="font-medium text-pink-500 hover:text-pink-600"
        >
          Sign in
        </Link>
      </p>
    </div>
  </div>
</div>

  );
};

export default Register;
