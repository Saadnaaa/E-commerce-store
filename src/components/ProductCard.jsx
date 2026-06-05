import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartProvider";

const ProductCard = ({ product }) => {
  const { addToCart, addToWishlist, wishlist, removeFromWishlist } =
    useContext(CartContext);
  const navigate = useNavigate();

  const isInWishlist = wishlist?.some((item) => item.id === product.id);

  const toggleWishlist = () => {
    if (isInWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group relative">
      {/* Image Section */}
      <div className="h-72 p-10 bg-slate-50 flex items-center justify-center overflow-hidden relative">
        <img
          src={product.image}
          alt={product.title}
          className="h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-700 ease-in-out"
        />
        <button
          onClick={toggleWishlist}
          className={`absolute top-4 right-4 p-3 rounded-full shadow-md transition-all duration-300 hover:scale-110 z-10 ${
            isInWishlist
              ? "bg-rose-50 text-rose-500"
              : "bg-white/80 backdrop-blur-sm text-slate-400 hover:text-rose-500"
          }`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-5 w-5"
            fill={isInWishlist ? "currentColor" : "none"}
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </button>
      </div>

      {/* Content Section */}
      <div className="p-6 space-y-3">
        <div className="flex justify-between items-center">
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">
            {product.category}
          </span>
          <div className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded-lg">
            <span className="text-amber-500">★</span>
            <span className="text-xs font-bold text-amber-700">
              {product.rating.rate}
            </span>
            <span className="text-[10px] text-amber-600/60">
              ({product.rating.count})
            </span>
          </div>
        </div>

        <h3 className="text-lg font-bold text-slate-800 line-clamp-1 group-hover:text-indigo-600 transition-colors duration-300">
          {product.title}
        </h3>

        <p className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-slate-900 to-slate-600">
          ${product.price}
        </p>

        <div className="grid grid-cols-2 gap-3 pt-2">
          <button
            onClick={() => navigate(`/products/${product.id}`)}
            className="py-3 bg-slate-900 text-white text-xs font-bold rounded-2xl hover:bg-indigo-600 transition-all duration-300 active:scale-95"
          >
            Details
          </button>
          <button
            onClick={() => addToCart(product)}
            className="py-3 bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-xs font-bold rounded-2xl hover:shadow-lg hover:shadow-indigo-200 transition-all duration-300 active:scale-95"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
