// src/pages/Home.jsx
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";
import { getProducts } from "../features/products/productSlice";

const Home = () => {
  const dispatch = useDispatch();
  const { products, isLoading, isError, message } = useSelector(
    (state) => state.products
  );

  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");

  useEffect(() => {
    dispatch(getProducts());
  }, [dispatch]);

  const safeProducts = Array.isArray(products) ? products : [];

  const categories = [
    "all",
    ...Array.from(
      new Set(safeProducts.map((p) => p.category).filter(Boolean))
    ),
  ];

  const filtered = safeProducts.filter((p) => {
    const matchesCategory = category === "all" || p.category === category;
    const matchesQuery =
      query.trim() === "" ||
      p.name?.toLowerCase().includes(query.trim().toLowerCase());
    return matchesCategory && matchesQuery;
  });

  if (isLoading) return <Loader fullScreen />;

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 via-pink-50 to-white">
      {/* Hero Banner */}
      <section
        className="relative h-72 md:h-96 flex items-center justify-center bg-cover bg-center rounded-b-3xl shadow-lg overflow-hidden"
        style={{ backgroundImage: `url(/src/assets/Banner.png)` }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 text-center px-6 md:px-12">
          <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight">
            𝓒𝓁𝓸𝓽𝓱𝓟𝓸𝓲𝓷𝓽 — Shape the morden style here...!
          </h1>
          <p className="mt-4 text-gray-200 text-sm md:text-base">
            Custom tees, hoodies & merch printed with love. Upload your design
            or choose from curated styles.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row justify-center gap-4">
            <Link className="inline-block px-6 py-3 rounded-xl bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold shadow-lg hover:from-purple-500 hover:to-pink-500 transition-all">
              Shop Now
            </Link>
            <Link className="inline-block px-6 py-3 rounded-xl bg-white/20 text-white font-semibold hover:bg-white/30 transition-all">
              Upload Design
            </Link>
          </div>
        </div>
      </section>

      {/* Search & Categories */}
      <div className="container mx-auto px-6 md:px-12 py-10">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div className="flex-1">
            <input
              type="search"
              placeholder="Search products..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full md:w-96 border border-gray-300 rounded-full px-5 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
            />
          </div>

          <div className="flex items-center gap-3 overflow-x-auto">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`whitespace-nowrap px-5 py-2 rounded-full font-medium transition ${
                  category === cat
                    ? "bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-lg"
                    : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-100"
                }`}
              >
                {cat === "all" ? "All" : capitalize(cat)}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Products */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl md:text-3xl font-semibold text-gray-800">
            Featured Products
          </h2>
          <Link className="text-pink-600 font-medium hover:underline" to="/products">
            View all
          </Link>
        </div>

        {isError ? (
          <div className="text-center text-red-500">{message}</div>
        ) : filtered.length === 0 ? (
          <div className="text-center text-gray-500">No products found.</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filtered.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

function capitalize(s) {
  if (!s) return s;
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export default Home;
