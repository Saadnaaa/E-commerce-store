import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartProvider";

const Navbar = () => {
  const { cart, wishlist } = useContext(CartContext);
  return (
    <nav className="flex items-center justify-between px-6 md:px-20 py-5 bg-white/80 backdrop-blur-md border-b border-slate-100 sticky top-0 z-50 shadow-sm">
      <Link to="/" className="group">
        <h2 className="text-2xl font-black text-slate-900 tracking-tighter transition-all duration-300 group-hover:scale-105">
          Shop<span className="text-indigo-600">Sphere</span>
        </h2>
      </Link>

      <div className="flex items-center gap-3 sm:gap-8">
        <Link
          to="/cart"
          className="relative group p-2 text-slate-600 hover:text-indigo-600 transition-all duration-300"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 group-hover:scale-110 transition-transform duration-300"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
            />
          </svg>
          {cart.length > 0 && (
            <span className="absolute top-0 right-0 bg-indigo-600 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full animate-bounce shadow-lg shadow-indigo-200">
              {cart.length}
            </span>
          )}
        </Link>
        <Link
          to="/wishlist"
          className="relative group p-2 text-slate-600 hover:text-red-500 transition-all duration-300 hover:scale-110"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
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
          {wishlist.length > 0 && (
            <span className="absolute top-0 right-0 bg-rose-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full animate-pulse shadow-lg shadow-rose-200">
              {wishlist.length}
            </span>
          )}
        </Link>
        <Link
          to="/checkout"
          className="px-4 sm:px-6 py-2 sm:py-2.5 bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-xs sm:text-sm font-bold rounded-full hover:from-indigo-700 hover:to-violet-700 transition-all duration-300 shadow-lg shadow-indigo-100 active:scale-95"
        >
          Checkout
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
