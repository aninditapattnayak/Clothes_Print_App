// client/src/components/Footer.jsx
import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/Logo.png"; // Your Cloth Point logo

export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-indigo-900 via-purple-900 to-pink-900 text-gray-100 pt-12">
      <div className="container mx-auto px-4 md:px-8">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-gray-700">
          {/* Brand & About */}
          <div>
            <Link to="/" className="flex items-center mb-4 group">
              <img
                src={logo}
                alt="Cloth Point"
                className="h-14 object-contain rounded-lg shadow-md transition-transform duration-300 group-hover:scale-105"
              />
              <span className="text-2xl font-bold text-white ml-3 tracking-wide group-hover:text-yellow-400 transition-colors">
                Cloth Point
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-gray-300">
              Cloth Point is your ultimate destination for stylish, customizable apparel. Bring your creativity to life with premium prints!
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-3 border-b border-gray-500 pb-2">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-yellow-400 transition-colors">Home</Link></li>
              <li><Link to="/products" className="hover:text-yellow-400 transition-colors">Products</Link></li>
              <li><Link to="/design-uploader" className="hover:text-yellow-400 transition-colors">Upload Design</Link></li>
              <li><Link to="/cart" className="hover:text-yellow-400 transition-colors">Cart</Link></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-white font-semibold mb-3 border-b border-gray-500 pb-2">Customer Service</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/order-tracking" className="hover:text-yellow-400 transition-colors">Order Tracking</Link></li>
              <li><Link to="/order-history" className="hover:text-yellow-400 transition-colors">Order History</Link></li>
              <li><Link to="/profile" className="hover:text-yellow-400 transition-colors">My Account</Link></li>
              <li><Link to="/contact" className="hover:text-yellow-400 transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-semibold mb-3 border-b border-gray-500 pb-2">Newsletter</h3>
            <p className="text-sm mb-4 text-gray-300">
              Subscribe to get the latest updates, discounts, and exclusive designs.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col sm:flex-row sm:items-center"
            >
              <input
                type="email"
                placeholder="Your email"
                className="px-3 py-2 rounded-md bg-gray-800 text-gray-200 placeholder-gray-400 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-yellow-400 w-full sm:w-auto sm:flex-1 mb-2 sm:mb-0"
              />
              <button
                type="submit"
                className="bg-yellow-500 hover:bg-yellow-600 px-4 py-2 rounded-md text-white font-medium sm:ml-2 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col sm:flex-row items-center justify-between py-5">
          <p className="text-sm text-gray-400">
            © {new Date().getFullYear()} Cloth Point. All rights reserved.
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-4 mt-3 sm:mt-0 text-xl">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-yellow-400 transition-colors">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-yellow-400 transition-colors">
              <i className="fab fa-instagram"></i>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-yellow-400 transition-colors">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="hover:text-yellow-400 transition-colors">
              <i className="fab fa-youtube"></i>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
