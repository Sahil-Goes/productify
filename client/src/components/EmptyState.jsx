import React from "react";

const EmptyState = ({ search, onAddProduct }) => {
  if (search) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center animate-fade-in">
        <div className="w-16 h-16 rounded-2xl bg-surface-100 flex items-center justify-center mb-4">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="text-slate-300">
            <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
            <path d="M19 19l6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M9 12h6M12 9v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
        <h3 className="font-display font-semibold text-slate-700 text-lg mb-1">No results found</h3>
        <p className="text-sm font-body text-slate-400 max-w-xs">
          No products matched "<span className="font-medium text-slate-600">{search}</span>". Try a different search term.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-24 text-center animate-fade-in">
      <div className="w-20 h-20 rounded-3xl bg-brand-50 flex items-center justify-center mb-6">
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none" className="text-brand-400">
          <rect x="3" y="3" width="13" height="13" rx="3" stroke="currentColor" strokeWidth="2" />
          <rect x="20" y="3" width="13" height="13" rx="3" stroke="currentColor" strokeWidth="2" />
          <rect x="3" y="20" width="13" height="13" rx="3" stroke="currentColor" strokeWidth="2" />
          <rect x="20" y="20" width="13" height="13" rx="3" stroke="currentColor" strokeWidth="2" />
        </svg>
      </div>
      <h3 className="font-display font-bold text-slate-800 text-xl mb-2">No products yet</h3>
      <p className="text-sm font-body text-slate-400 max-w-xs mb-6">
        Your WooCommerce store has no products, or the connection isn't configured yet.
      </p>
      <button onClick={onAddProduct} className="btn-primary">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M7 1v12M1 7h12" stroke="white" strokeWidth="2" strokeLinecap="round" />
        </svg>
        Add Your First Product
      </button>
    </div>
  );
};

export default EmptyState;