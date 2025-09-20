// src/components/ProductCard.jsx
import React from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addToCart } from "../features/cart/cartSlice";
import formatPrice from "../utils/formatPrice";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  if (!product) return null;

  const handleAddToCart = (e) => {
    e.stopPropagation();
    dispatch(addToCart({ ...product, quantity: 1 }));
  };

  return (
    <div
      className="bg-gradient-to-br from-purple-50 via-pink-50 to-white shadow-lg rounded-2xl overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer"
      onClick={() => navigate(`/products/${product._id}`)}
    >
      {/* Product Image */}
      <div className="relative">
        <img
          src={product.image || "/placeholder.png"}
          alt={product.name}
          className="w-full h-64 object-cover rounded-t-2xl transition-transform duration-300 hover:scale-110"
        />
        {product.isNew && (
          <span className="absolute top-3 left-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md">
            NEW
          </span>
        )}
      </div>

      {/* Product Info */}
      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-800 truncate hover:text-pink-600 transition-colors">
          {product.name}
        </h3>
        <p className="text-gray-500 text-sm mt-2 line-clamp-2">
          {product.description}
        </p>

        {/* Price & Button */}
        <div className="mt-5 flex items-center justify-between">
          <span className="text-purple-700 font-extrabold text-xl">
            {formatPrice(product.price)}
          </span>
          <button
            onClick={handleAddToCart}
            className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-purple-500 hover:to-pink-500 text-white font-semibold px-5 py-2 rounded-xl shadow-lg transition-all duration-300"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
