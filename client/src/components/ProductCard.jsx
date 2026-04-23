import React, { useState } from "react";

const statusColors = {
  publish: { bg: "bg-emerald-50", text: "text-emerald-700", dot: "bg-emerald-500", label: "Published" },
  draft:   { bg: "bg-amber-50",   text: "text-amber-700",   dot: "bg-amber-500",   label: "Draft" },
  private: { bg: "bg-slate-100",  text: "text-slate-600",   dot: "bg-slate-400",   label: "Private" },
};

const ProductCard = ({ product, onEdit, onDelete, onViewDetail }) => {
  const [deleting, setDeleting] = useState(false);

  const status = statusColors[product.status] || statusColors.draft;
  const price = product.regular_price || product.price || "—";
  const categories = product.categories?.map((c) => c.name).join(", ") || "Uncategorized";

  const stripHtml = (html) => {
    const tmp = document.createElement("div");
    tmp.innerHTML = html || "";
    return tmp.textContent || tmp.innerText || "";
  };
  const description = stripHtml(product.short_description || product.description || "");

  const handleDelete = async (e) => {
    e.stopPropagation();
    if (!window.confirm(`Delete "${product.name}"? This cannot be undone.`)) return;
    setDeleting(true);
    await onDelete(product.id);
    setDeleting(false);
  };

  const handleEdit = (e) => {
    e.stopPropagation();
    onEdit(product);
  };

  return (
    <div
      className="product-card card group animate-slide-up flex flex-col overflow-hidden cursor-pointer active:scale-[0.98] transition-transform"
      onClick={() => onViewDetail(product)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && onViewDetail(product)}
      aria-label={`View details for ${product.name}`}
    >
      {/* Image */}
      <div className="relative h-44 bg-gradient-to-br from-surface-100 to-surface-200 overflow-hidden">
        {product.images?.[0]?.src ? (
          <img
            src={product.images[0].src}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" className="text-slate-300">
              <rect x="4" y="4" width="32" height="32" rx="6" stroke="currentColor" strokeWidth="2" />
              <circle cx="14" cy="15" r="3" stroke="currentColor" strokeWidth="2" />
              <path d="M4 27l8-6 6 5 6-7 12 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        )}

        {/* "Tap to view" hint on mobile */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-200 flex items-center justify-center">
          <span className="opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 backdrop-blur-sm text-white text-xs font-body font-medium px-3 py-1.5 rounded-full">
            View details
          </span>
        </div>

        <span className={`absolute top-3 right-3 tag ${status.bg} ${status.text} gap-1`}>
          <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
          {status.label}
        </span>
        <span className="absolute top-3 left-3 tag bg-black/20 text-white font-mono backdrop-blur-sm text-xs">
          #{product.id}
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4 sm:p-5">
        <p className="text-xs font-body font-medium text-brand-600 uppercase tracking-wider mb-1.5">{categories}</p>
        <h3 className="font-display font-semibold text-slate-900 text-sm sm:text-base leading-snug mb-2 line-clamp-2">
          {product.name}
        </h3>
        {description && (
          <p className="text-xs sm:text-sm font-body text-slate-500 leading-relaxed line-clamp-2 mb-4 flex-1">
            {description}
          </p>
        )}
        {!description && <div className="flex-1" />}

        {/* Price + Actions */}
        <div className="flex items-center justify-between pt-3 sm:pt-4 border-t border-surface-100">
          <div>
            {price !== "—" ? (
              <span className="font-display font-bold text-lg sm:text-xl text-slate-900">
                ₹{parseFloat(price).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
              </span>
            ) : (
              <span className="font-body text-slate-400 text-xs sm:text-sm italic">Price not set</span>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={handleEdit}
              className="p-2 rounded-lg hover:bg-brand-50 text-slate-400 hover:text-brand-600 transition-colors"
              title="Edit product"
            >
              <svg width="14" height="14" viewBox="0 0 15 15" fill="none">
                <path d="M11.5 1.5l2 2-9 9H2.5v-2l9-9z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              onClick={handleDelete}
              disabled={deleting}
              className="p-2 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-500 transition-colors disabled:opacity-40"
              title="Delete product"
            >
              {deleting ? (
                <svg className="animate-spin" width="14" height="14" viewBox="0 0 15 15" fill="none">
                  <circle cx="7.5" cy="7.5" r="6" stroke="currentColor" strokeWidth="1.5" strokeDasharray="28" strokeDashoffset="10" />
                </svg>
              ) : (
                <svg width="14" height="14" viewBox="0 0 15 15" fill="none">
                  <path d="M2 4h11M5 4V2.5a.5.5 0 01.5-.5h4a.5.5 0 01.5.5V4M6 7v4M9 7v4M3 4l1 9a1 1 0 001 1h5a1 1 0 001-1l1-9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;