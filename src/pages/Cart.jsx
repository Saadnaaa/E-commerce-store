import React, { useContext } from "react";
import { CartContext } from "../context/CartProvider";
import { Link } from "react-router-dom";

const Cart = () => {
  const { cart, increaseQuantity, decreaseQuantity, removeFromCart } =
    useContext(CartContext);

  const totalAmount = cart
    .reduce((acc, item) => acc + item.price * item.quantity, 0)
    .toFixed(2);

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 min-h-screen">
      <h1 className="text-3xl md:text-4xl font-black text-slate-900 mb-10">
        My <span className="text-indigo-600">Cart</span>
      </h1>

      {cart.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 bg-white rounded-3xl border border-dashed border-slate-200">
          <h3 className="text-xl font-bold text-slate-400">
            Your cart is currently empty
          </h3>
        </div>
      ) : (
        <div className="space-y-8">
          <div className="grid gap-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row items-center gap-6 p-6 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all"
              >
                <div className="w-24 h-24 bg-slate-50 rounded-xl p-3 flex items-center justify-center">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="max-h-full object-contain mix-blend-multiply"
                  />
                </div>

                <div className="flex-1 text-center sm:text-left">
                  <h3 className="text-lg font-bold text-slate-800 line-clamp-1">
                    {item.title}
                  </h3>
                  <p className="text-indigo-600 font-bold">${item.price}</p>
                </div>

                <div className="flex items-center gap-6 md:gap-10">
                  <div className="flex items-center gap-3 bg-slate-50 rounded-xl p-1 border border-slate-100">
                    <button
                      onClick={() => decreaseQuantity(item.id)}
                      className="w-8 h-8 flex items-center justify-center bg-white rounded-lg shadow-sm hover:bg-indigo-50 hover:text-indigo-600 text-slate-400 transition-all font-bold active:scale-95"
                    >
                      -
                    </button>
                    <span className="text-sm font-black text-slate-700 min-w-[24px] text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => increaseQuantity(item.id)}
                      className="w-8 h-8 flex items-center justify-center bg-white rounded-lg shadow-sm hover:bg-indigo-50 hover:text-indigo-600 text-slate-400 transition-all font-bold active:scale-95"
                    >
                      +
                    </button>
                  </div>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-2 text-slate-300 hover:text-red-500 transition-colors group"
                    title="Remove from cart"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h6a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>

                  <p className="text-xl font-black text-slate-900 w-24 text-right">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 bg-slate-900 text-white rounded-3xl flex flex-col md:flex-row justify-between items-center gap-8 shadow-2xl shadow-slate-200">
            <div className="text-center md:text-left">
              <p className="text-slate-400 font-bold uppercase tracking-[0.2em] text-xs mb-1">
                Estimated Total
              </p>
              <h2 className="text-4xl font-black">${totalAmount}</h2>
            </div>
            <Link to="/checkout">
              <button className="w-full md:w-auto px-12 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-xl transition-all active:scale-95 shadow-xl shadow-indigo-500/20">
                PROCEED TO CHECKOUT
              </button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
