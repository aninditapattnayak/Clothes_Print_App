// client/src/components/CartItem.jsx
import React from "react";
import formatPrice from "../utils/formatPrice";

const CartItem = ({ item }) => {
  return (
    <div className="flex justify-between items-center p-4 mb-3 rounded-lg shadow-md bg-white hover:shadow-lg transition-shadow duration-300">
      <div className="flex items-center gap-4">
        {/* Optional: Add product image if available */}
        {item.image && (
          <img 
            src={item.image} 
            alt={item.name} 
            className="w-16 h-16 object-cover rounded-lg"
          />
        )}
        <div>
          <p className="font-bold text-gray-800 text-lg">{item.name}</p>
          <p className="text-sm text-gray-500">
            {formatPrice(item.price)} x <span className="font-medium">{item.quantity}</span>
          </p>
        </div>
      </div>
      <p className="font-bold text-indigo-600 text-lg">
        {formatPrice(item.price * item.quantity)}
      </p>
    </div>
  );
};

export default CartItem;
