import React from "react";

const statusColors = {
  publish: { bg: "bg-emerald-50", text: "text-emerald-700", dot: "bg-emerald-500", label: "Published" },
  draft:   { bg: "bg-amber-50",   text: "text-amber-700",   dot: "bg-amber-500",   label: "Draft" },
  private: { bg: "bg-slate-100",  text: "text-slate-600",   dot: "bg-slate-400",   label: "Private" },
};

const stripHtml = (html) => {
  const tmp = document.createElement("div");
  tmp.innerHTML = html || "";
  return tmp.textContent || tmp.innerText || "";
};

const ProductRow = ({ product, onEdit, onDelete, onViewDetail }) => {
  const status = statusColors[product.status] || statusColors.draft;
  const price = product.regular_price || product.price || null;
  const categories = product.categories?.map((c) => c.name).join(", ") || "Uncategorized";
  const description = stripHtml(product.short_description || product.description || "");

  return (
    <div
      className="card px-4 sm:px-5 py-3 sm:py-4 flex items-center gap-3 sm:gap-4 hover:shadow-card-hover transition-shadow duration-200 group animate-slide-up cursor-pointer active:scale-[0.99]"
      onClick={() => onViewDetail(product)}
    >
      {/* Thumbnail */}
      <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl overflow-hidden bg-surface-100 flex-shrink-0">
        {product.images?.[0]?.src ? (
          <img src={product.images[0].src} alt={product.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-300">
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
              <rect x="2" y="2" width="16" height="16" rx="3" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="7" cy="8" r="2" stroke="currentColor" strokeWidth="1.5" />
              <path d="M2 15l5-4 3 3 4-5 4 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        )}
      </div>

      {/* Name + description */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="hidden sm:inline text-xs font-mono text-slate-400">#{product.id}</span>
          <h3 className="font-display font-semibold text-slate-900 text-sm truncate">{product.name}</h3>
        </div>
        {description && (
          <p className="text-xs font-body text-slate-400 truncate mt-0.5">{description}</p>
        )}
      </div>

      {/* Category — hidden on small mobile */}
      <div className="hidden md:block w-36 flex-shrink-0">
        <span className="text-xs font-body text-brand-600 font-medium truncate block">{categories}</span>
      </div>

      {/* Price */}
      <div className="w-24 sm:w-28 flex-shrink-0 text-right">
        {price ? (
          <span className="font-display font-bold text-slate-900 text-sm">
            ₹{parseFloat(price).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
          </span>
        ) : (
          <span className="text-slate-400 text-xs font-body italic">Not set</span>
        )}
      </div>

      {/* Status — hidden on small screens */}
      <div className="hidden sm:flex w-24 flex-shrink-0 justify-center">
        <span className={`tag ${status.bg} ${status.text} gap-1`}>
          <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
          {status.label}
        </span>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1 flex-shrink-0" onClick={(e) => e.stopPropagation()}>
        <button
          onClick={() => onEdit(product)}
          className="p-2 rounded-lg hover:bg-brand-50 text-slate-400 hover:text-brand-600 transition-colors"
          title="Edit"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M10 1.5l2 2-8 8H2.5v-2l8-8z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button
          onClick={() => window.confirm(`Delete "${product.name}"?`) && onDelete(product.id)}
          className="p-2 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors"
          title="Delete"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M2 3.5h10M4.5 3.5V2a.5.5 0 01.5-.5h4a.5.5 0 01.5.5v1.5M5.5 6.5v3.5M8.5 6.5v3.5M3 3.5l.8 8a1 1 0 001 .9h4.4a1 1 0 001-.9l.8-8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default ProductRow;
