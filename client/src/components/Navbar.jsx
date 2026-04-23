import React from "react";

const Navbar = ({ onAddProduct, productCount }) => {
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-surface-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-brand-600 flex items-center justify-center shadow-sm flex-shrink-0">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
              <rect x="1" y="1" width="6" height="6" rx="1.5" fill="white" />
              <rect x="9" y="1" width="6" height="6" rx="1.5" fill="white" opacity="0.7" />
              <rect x="1" y="9" width="6" height="6" rx="1.5" fill="white" opacity="0.7" />
              <rect x="9" y="9" width="6" height="6" rx="1.5" fill="white" opacity="0.4" />
            </svg>
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="font-display font-bold text-base sm:text-lg text-slate-900 tracking-tight">Productify</span>
            <span className="hidden lg:inline text-xs font-body text-slate-400 font-medium">Product Information Management</span>
          </div>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2 sm:gap-4">
          {productCount !== null && (
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-surface-100 rounded-lg">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-body font-medium text-slate-500">
                {productCount} product{productCount !== 1 ? "s" : ""}
              </span>
            </div>
          )}
          <button onClick={onAddProduct} className="btn-primary text-xs sm:text-sm px-3 sm:px-5 py-2 sm:py-2.5">
            <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
              <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
            <span className="hidden xs:inline sm:inline">Add Product</span>
            <span className="xs:hidden sm:hidden">Add</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;