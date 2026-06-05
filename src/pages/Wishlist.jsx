import React, { useContext, useState } from "react";
import { CartContext } from "../context/CartProvider";
import { Link } from "react-router-dom";

const Wishlist = () => {
  const { wishlist, removeFromWishlist, clearWishlist, addToCart } =
    useContext(CartContext);
  const [isOrdered, setIsOrdered] = useState(false);

  const handlePlaceOrder = () => {
    setIsOrdered(true);
    setTimeout(() => {
      clearWishlist();
      setIsOrdered(false);
    }, 3000);
  };

  const totalPrice = wishlist
    .reduce((acc, item) => acc + item.price, 0)
    .toFixed(2);

  if (isOrdered) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] space-y-4 animate-in fade-in zoom-in duration-500">
        <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center animate-bounce shadow-2xl shadow-green-100">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-10 w-10"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={3}
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <h2 className="text-3xl font-black text-slate-900">
          Order Placed Successfully!
        </h2>
        <p className="text-slate-500 font-medium">
          Your wishlist items are on the way.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-20 py-12 min-h-screen animate-in fade-in slide-in-from-bottom-4 duration-700">
      <h1 className="text-3xl md:text-4xl font-black text-slate-900 mb-10">
        My <span className="text-indigo-600">Wishlist</span>
      </h1>

      {wishlist.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-32 bg-white rounded-[2.5rem] border border-dashed border-slate-200 shadow-inner">
          <p className="text-xl font-bold text-slate-400">
            Your wishlist is empty
          </p>
          <Link
            to="/products"
            className="mt-6 px-8 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-indigo-600 transition-all active:scale-95"
          >
            Browse Products →
          </Link>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-12">
          <div className="lg:w-2/3 space-y-6">
            {wishlist.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row items-center gap-6 p-8 bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 group"
              >
                <div className="w-32 h-32 bg-slate-50 rounded-2xl p-4 flex items-center justify-center shrink-0">
                  <img
                    src={item.image}
                    className="max-h-full object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="flex-1 text-center sm:text-left min-w-0">
                  <h3 className="font-bold text-slate-800 text-lg line-clamp-1">
                    {item.title}
                  </h3>
                  <p className="text-indigo-600 font-black text-xl mt-1">
                    ${item.price}
                  </p>
                  <div className="flex gap-4 mt-4 justify-center sm:justify-start">
                    <button
                      onClick={() => {
                        addToCart(item);
                        removeFromWishlist(item.id);
                      }}
                      className="text-xs font-black text-indigo-600 hover:text-indigo-700 uppercase tracking-widest transition-colors"
                    >
                      Add to Cart
                    </button>
                    <button
                      onClick={() => removeFromWishlist(item.id)}
                      className="text-xs font-black text-rose-400 hover:text-rose-600 uppercase tracking-widest transition-colors"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:w-1/3">
            <div className="bg-slate-900 text-white p-10 rounded-[2.5rem] shadow-2xl shadow-indigo-100 space-y-8 sticky top-28 border border-slate-800">
              <h2 className="text-xl font-bold border-b border-slate-700 pb-4">
                Wishlist Summary
              </h2>
              <div className="space-y-4">
                <div className="flex justify-between text-slate-400 font-medium">
                  <span>Items Count</span>
                  <span>{wishlist.length}</span>
                </div>
                <div className="flex justify-between items-end pt-2">
                  <span className="text-slate-400 font-medium">Subtotal</span>
                  <span className="text-4xl font-black text-indigo-400">
                    ${totalPrice}
                  </span>
                </div>
              </div>
              <button
                onClick={handlePlaceOrder}
                className="w-full py-5 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white font-black rounded-2xl transition-all shadow-xl shadow-indigo-500/20 active:scale-[0.98]"
              >
                PLACE WISHLIST ORDER
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default Wishlist;
