import React, { useContext, useState } from "react";
import { CartContext } from "../context/CartProvider";
import { useNavigate } from "react-router-dom";

const Checkout = () => {
  const { cart, clearCart } = useContext(CartContext);
  const [isOrdered, setIsOrdered] = useState(false);
  const navigate = useNavigate();

  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0,
  );
  const total = subtotal.toFixed(2);

  const handlePlaceOrder = () => {
    setIsOrdered(true);
    // Show success message for 3 seconds, then empty cart and redirect
    setTimeout(() => {
      clearCart();
      setIsOrdered(false);
      navigate("/products");
    }, 3000);
  };

  if (isOrdered) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] space-y-4 animate-in fade-in duration-500">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center animate-bounce">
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
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">
          Order Placed Successfully!
        </h2>
        <p className="text-slate-500 font-medium">
          Thank you for your purchase. Redirecting you to shop...
        </p>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6">
        <h2 className="text-2xl font-bold text-slate-400">
          Your checkout is empty
        </h2>
        <button
          onClick={() => navigate("/products")}
          className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold"
        >
          Return to Shop
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 md:px-20 py-12">
      <h1 className="text-3xl md:text-4xl font-black text-slate-900 mb-10">
        Checkout
      </h1>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Left: Order Items */}
        <div className="lg:w-2/3 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm">
            <div className="px-8 py-6 border-b border-slate-50">
              <h2 className="font-bold text-lg text-slate-800">
                Order Summary
              </h2>
            </div>
            <div className="divide-y divide-slate-50">
              {cart.map((item) => (
                <div key={item.id} className="p-8 flex items-center gap-6">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-16 h-16 object-contain"
                  />
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-800 line-clamp-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-400 font-medium">
                      Quantity: {item.quantity}
                    </p>
                  </div>
                  <p className="font-black text-slate-900">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Payment Summary Card */}
        <div className="lg:w-1/3">
          <div className="bg-slate-900 text-white p-8 rounded-3xl shadow-2xl space-y-6 sticky top-28">
            <h2 className="text-xl font-bold border-b border-slate-700 pb-4">
              Payment Totals
            </h2>
            <div className="space-y-4">
              <div className="flex justify-between text-slate-400 font-medium">
                <span>Subtotal</span>
                <span>${total}</span>
              </div>
              <div className="flex justify-between text-slate-400 font-medium">
                <span>Shipping</span>
                <span className="text-green-400 font-bold uppercase text-xs">
                  Free
                </span>
              </div>
              <div className="flex justify-between items-end pt-4 border-t border-slate-800">
                <span className="text-slate-400 font-medium">Total Amount</span>
                <span className="text-3xl font-black">${total}</span>
              </div>
            </div>
            <button
              onClick={handlePlaceOrder}
              className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-xl transition-all active:scale-95 shadow-xl shadow-indigo-500/20"
            >
              PLACE ORDER NOW
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
