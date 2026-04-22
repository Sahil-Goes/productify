import React from "react";

const ErrorState = ({ message, onRetry }) => (
  <div className="flex flex-col items-center justify-center py-24 text-center animate-fade-in">
    <div className="w-16 h-16 rounded-2xl bg-red-50 flex items-center justify-center mb-4">
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="text-red-400">
        <circle cx="14" cy="14" r="11" stroke="currentColor" strokeWidth="2" />
        <path d="M14 9v5.5M14 18v.5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    </div>
    <h3 className="font-display font-semibold text-slate-700 text-lg mb-1">Something went wrong</h3>
    <p className="text-sm font-body text-slate-400 max-w-sm mb-1">{message || "Failed to load products from WooCommerce."}</p>
    <p className="text-xs font-body text-slate-300 mb-6">Check your server is running and environment variables are set correctly.</p>
    <button onClick={onRetry} className="btn-secondary text-sm">
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path d="M12 2A6 6 0 001 7M2 12A6 6 0 0013 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M10.5 10.5v-3h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      Try Again
    </button>
  </div>
);

export default ErrorState;