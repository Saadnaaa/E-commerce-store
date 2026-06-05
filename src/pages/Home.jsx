import React from "react";
import hero from "../assets/images/hero2.jpg";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-12 md:py-24 bg-white min-h-[80vh] gap-12 overflow-hidden">
      {/* Left Section */}
      <div className="md:w-1/2 space-y-6 text-center md:text-left">
        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
          Explore Our <span className="text-indigo-600">Premium</span>{" "}
          Collection
        </h1>
        <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-lg mx-auto md:mx-0 font-medium">
          Discover a curated selection of top-rated products designed to fit
          your lifestyle. From trending fashion to cutting-edge electronics, we
          bring you quality and value right to your doorstep.
        </p>
        <Link to="/products">
          {" "}
          <button className="px-10 py-4 bg-indigo-600 text-white font-bold rounded-xl shadow-lg hover:bg-indigo-700 hover:shadow-indigo-200 transition-all duration-300 transform hover:-translate-y-1 active:scale-95">
            Explore Products
          </button>
        </Link>
      </div>

      {/* Right Section */}
      <div className="md:w-1/2 flex justify-center items-center">
        <img
          src={hero}
          alt="Hero"
          className="w-full max-w-md md:max-w-full rounded-2xl shadow-2xl transform hover:rotate-1 hover:scale-105 transition-transform duration-500 ease-out cursor-pointer"
        />
      </div>
    </div>
  );
};

export default Home;
