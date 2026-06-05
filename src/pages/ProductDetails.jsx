import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getProductById } from "../services/api";
import { CartContext } from "../context/CartProvider";

const ProductDetails = () => {
  const { addToCart } = useContext(CartContext);
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const data = await getProductById(id);
        setProduct(data);
      } catch (err) {
        setError("Failed to load product");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <div className="w-12 h-12 border-4 border-slate-200 border-t-indigo-600 rounded-full animate-spin"></div>
        <h2 className="text-xl font-bold text-slate-900 animate-pulse uppercase tracking-wider">
          Loading Product....
        </h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
        <h2 className="text-2xl font-bold text-red-500">{error}</h2>
        <button
          onClick={() => navigate("/products")}
          className="px-6 py-2 bg-slate-900 text-white rounded-lg font-bold hover:bg-indigo-600 transition-colors"
        >
          Back to Shop
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-20 py-12">
      <button
        onClick={() => navigate(-1)}
        className="mb-8 flex items-center gap-2 text-slate-500 hover:text-indigo-600 font-bold transition-colors group"
      >
        <span className="group-hover:-translate-x-1 transition-transform">
          ←
        </span>{" "}
        Back
      </button>

      <div className="flex flex-col lg:flex-row gap-12 items-start">
        {/* Image Section */}
        <div className="w-full lg:w-1/2 bg-white rounded-3xl p-8 md:p-12 border border-slate-100 shadow-sm flex items-center justify-center">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-[400px] object-contain mix-blend-multiply hover:scale-105 transition-transform duration-500"
          />
        </div>

        {/* Details Section */}
        <div className="w-full lg:w-1/2 space-y-6">
          <span className="text-indigo-600 font-bold uppercase tracking-widest text-xs px-3 py-1 bg-indigo-50 rounded-full w-fit block">
            {product.category}
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 leading-tight">
            {product.title}
          </h2>

          <div className="flex items-center gap-2 bg-amber-50 px-3 py-1 rounded-lg text-amber-700 font-bold w-fit">
            <span>★ {product.rating.rate}</span>
            <span className="text-amber-600/50 font-medium">|</span>
            <span className="text-sm">{product.rating.count} Reviews</span>
          </div>

          <p className="text-slate-600 text-lg leading-relaxed font-medium">
            {product.description}
          </p>

          <p className="text-4xl font-black text-slate-900">${product.price}</p>

          <button
            onClick={() => addToCart(product)}
            className="w-full py-4 bg-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-indigo-100 hover:bg-indigo-700 hover:shadow-indigo-200 transition-all active:scale-95"
          >
            Add To Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
