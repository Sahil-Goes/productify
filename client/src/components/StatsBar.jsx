import React from "react";

const StatCard = ({ label, value, icon, color }) => (
  <div className="card px-4 sm:px-5 py-3 sm:py-4 flex items-center gap-3 sm:gap-4">
    <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${color}`}>
      {icon}
    </div>
    <div className="min-w-0">
      <p className="text-xl sm:text-2xl font-display font-bold text-slate-900 leading-none">{value ?? "—"}</p>
      <p className="text-xs font-body text-slate-500 font-medium mt-0.5 truncate">{label}</p>
    </div>
  </div>
);

const StatsBar = ({ products }) => {
  const published = products.filter((p) => p.status === "publish").length;
  const drafts = products.filter((p) => p.status === "draft").length;
  const withPrice = products.filter((p) => p.regular_price && parseFloat(p.regular_price) > 0).length;
  const avgPrice = withPrice
    ? (products.reduce((a, p) => a + parseFloat(p.regular_price || 0), 0) / products.length).toFixed(0)
    : null;

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-5 sm:mb-6">
      <StatCard label="Total Products" value={products.length} color="bg-brand-50"
        icon={<svg width="16" height="16" viewBox="0 0 18 18" fill="none" className="text-brand-600"><rect x="1" y="1" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="1.5" /><rect x="10" y="1" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="1.5" /><rect x="1" y="10" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="1.5" /><rect x="10" y="10" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="1.5" /></svg>}
      />
      <StatCard label="Published" value={published} color="bg-emerald-50"
        icon={<svg width="16" height="16" viewBox="0 0 18 18" fill="none" className="text-emerald-600"><circle cx="9" cy="9" r="7" stroke="currentColor" strokeWidth="1.5" /><path d="M5.5 9l2.5 2.5 4.5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>}
      />
      <StatCard label="Drafts" value={drafts} color="bg-amber-50"
        icon={<svg width="16" height="16" viewBox="0 0 18 18" fill="none" className="text-amber-600"><path d="M9 1v9M9 13v1" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /><circle cx="9" cy="9" r="7" stroke="currentColor" strokeWidth="1.5" /></svg>}
      />
      <StatCard label="Avg. Price" value={avgPrice ? `₹${parseInt(avgPrice).toLocaleString("en-IN")}` : "N/A"} color="bg-violet-50"
        icon={<svg width="16" height="16" viewBox="0 0 18 18" fill="none" className="text-violet-600"><path d="M9 1v1M9 16v1M1 9h1M16 9h1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /><circle cx="9" cy="9" r="5" stroke="currentColor" strokeWidth="1.5" /><path d="M7 11c0 .5.5 1 2 1s2-.5 2-1.5S10 9 9 9s-2-.5-2-1.5S7.5 6 9 6s2 .5 2 1" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" /></svg>}
      />
    </div>
  );
};

export default StatsBar;