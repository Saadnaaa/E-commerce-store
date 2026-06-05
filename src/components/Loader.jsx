import React from "react";

const Loader = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
      <div className="w-12 h-12 border-4 border-slate-200 border-t-indigo-600 rounded-full animate-spin"></div>
      <h2 className="text-xl font-bold text-slate-900 animate-pulse uppercase tracking-wider">
        Loading Products...
      </h2>
    </div>
  );
};

export default Loader;
