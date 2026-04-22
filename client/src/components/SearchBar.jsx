import React from "react";

const SearchBar = ({ search, onSearch, onRefresh, loading, view, onViewChange }) => {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-6">
      {/* Search input */}
      <div className="relative flex-1 w-full sm:max-w-xs">
        <svg
          className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          width="15" height="15" viewBox="0 0 15 15" fill="none"
        >
          <circle cx="6.5" cy="6.5" r="5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M10.5 10.5l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <input
          type="text"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search products..."
          className="input-field pl-9 w-full"
        />
      </div>

      <div className="flex items-center gap-2 ml-auto">
        {/* View toggle */}
        <div className="flex items-center bg-surface-100 rounded-xl p-1 gap-0.5">
          <button
            onClick={() => onViewChange("grid")}
            className={`p-2 rounded-lg transition-colors ${view === "grid" ? "bg-white shadow-sm text-brand-600" : "text-slate-400 hover:text-slate-600"}`}
            title="Grid view"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <rect x="1" y="1" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.5" />
              <rect x="8" y="1" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.5" />
              <rect x="1" y="8" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.5" />
              <rect x="8" y="8" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </button>
          <button
            onClick={() => onViewChange("list")}
            className={`p-2 rounded-lg transition-colors ${view === "list" ? "bg-white shadow-sm text-brand-600" : "text-slate-400 hover:text-slate-600"}`}
            title="List view"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M5 2.5h8M5 7h8M5 11.5h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
              <circle cx="2" cy="2.5" r="1" fill="currentColor" />
              <circle cx="2" cy="7" r="1" fill="currentColor" />
              <circle cx="2" cy="11.5" r="1" fill="currentColor" />
            </svg>
          </button>
        </div>

        {/* Refresh */}
        <button
          onClick={onRefresh}
          disabled={loading}
          className="btn-secondary text-sm disabled:opacity-60 disabled:cursor-not-allowed"
          title="Refresh products"
        >
          <svg
            className={loading ? "animate-spin" : ""}
            width="14" height="14" viewBox="0 0 14 14" fill="none"
          >
            <path d="M12.5 2.5A6 6 0 001.5 7M1.5 11.5A6 6 0 0012.5 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M11.5 11.5v-3h3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="hidden sm:inline">Refresh</span>
        </button>
      </div>
    </div>
  );
};

export default SearchBar;