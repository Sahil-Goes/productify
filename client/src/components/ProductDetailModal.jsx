import React, { useState } from "react";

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

const ProductDetailModal = ({ product, onClose, onEdit, onDelete }) => {
  const [activeImage, setActiveImage] = useState(0);
  const [deleting, setDeleting] = useState(false);

  if (!product) return null;

  const status = statusColors[product.status] || statusColors.draft;
  const price = product.regular_price || product.price || null;
  const salePrice = product.sale_price || null;
  const categories = product.categories?.map((c) => c.name).join(", ") || "Uncategorized";
  const description = stripHtml(product.description || "");
  const shortDescription = stripHtml(product.short_description || "");
  const images = product.images || [];
  const tags = product.tags?.map((t) => t.name) || [];

  const handleDelete = async () => {
    if (!window.confirm(`Delete "${product.name}"? This cannot be undone.`)) return;
    setDeleting(true);
    await onDelete(product.id);
    setDeleting(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 modal-backdrop animate-fade-in"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="bg-white rounded-t-3xl sm:rounded-2xl shadow-2xl w-full sm:max-w-2xl animate-slide-up max-h-[95vh] sm:max-h-[88vh] flex flex-col">

        {/* Mobile drag handle */}
        <div className="sm:hidden flex justify-center pt-3 pb-1 flex-shrink-0">
          <div className="w-10 h-1 bg-surface-200 rounded-full" />
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto">

          {/* Image gallery */}
          <div className="relative bg-surface-100 overflow-hidden" style={{ minHeight: images.length ? "260px" : "0" }}>
            {images.length > 0 ? (
              <>
                <img
                  src={images[activeImage]?.src}
                  alt={product.name}
                  className="w-full object-cover"
                  style={{ maxHeight: "300px", width: "100%", objectFit: "cover" }}
                />
                {/* Thumbnail strip */}
                {images.length > 1 && (
                  <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2 px-4">
                    {images.map((img, idx) => (
                      <button
                        key={idx}
                        onClick={() => setActiveImage(idx)}
                        className={`w-12 h-12 rounded-lg overflow-hidden border-2 transition-all ${
                          idx === activeImage ? "border-brand-500 scale-110 shadow-md" : "border-white/60 opacity-70 hover:opacity-100"
                        }`}
                      >
                        <img src={img.src} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div className="h-32 flex items-center justify-center bg-gradient-to-br from-surface-100 to-surface-200">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none" className="text-slate-200">
                  <rect x="4" y="4" width="40" height="40" rx="8" stroke="currentColor" strokeWidth="2" />
                  <circle cx="17" cy="19" r="4" stroke="currentColor" strokeWidth="2" />
                  <path d="M4 34l10-8 8 7 8-10 14 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            )}

            {/* Close button overlay */}
            <button
              onClick={onClose}
              className="absolute top-3 right-3 w-8 h-8 bg-black/30 hover:bg-black/50 backdrop-blur-sm rounded-xl flex items-center justify-center text-white transition-colors"
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M1 1l10 10M11 1L1 11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>

            {/* ID badge */}
            <span className="absolute top-3 left-3 tag bg-black/30 text-white font-mono text-xs backdrop-blur-sm">
              #{product.id}
            </span>
          </div>

          {/* Content */}
          <div className="px-5 sm:px-6 py-5 space-y-5">
            {/* Top row: category + status */}
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="text-xs font-body font-semibold text-brand-600 uppercase tracking-wider">{categories}</span>
              <span className={`tag ${status.bg} ${status.text} gap-1`}>
                <span className={`w-1.5 h-1.5 rounded-full ${status.dot}`} />
                {status.label}
              </span>
            </div>

            {/* Name */}
            <h2 className="font-display font-bold text-xl sm:text-2xl text-slate-900 leading-snug">
              {product.name}
            </h2>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              {price ? (
                <>
                  <span className="font-display font-bold text-3xl text-slate-900">
                    ₹{parseFloat(price).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                  </span>
                  {salePrice && parseFloat(salePrice) > 0 && (
                    <span className="text-sm font-body text-slate-400 line-through">
                      ₹{parseFloat(salePrice).toLocaleString("en-IN", { minimumFractionDigits: 2 })}
                    </span>
                  )}
                </>
              ) : (
                <span className="text-slate-400 font-body italic">Price not set</span>
              )}
              {product.stock_status && (
                <span className={`tag ml-auto ${product.stock_status === "instock" ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-600"}`}>
                  {product.stock_status === "instock" ? "In Stock" : "Out of Stock"}
                </span>
              )}
            </div>

            {/* Short description */}
            {shortDescription && (
              <p className="text-sm font-body text-slate-600 leading-relaxed border-l-2 border-brand-200 pl-3">
                {shortDescription}
              </p>
            )}

            {/* Full description */}
            {description && (
              <div>
                <h4 className="text-xs font-body font-semibold text-slate-400 uppercase tracking-wider mb-2">Description</h4>
                <p className="text-sm font-body text-slate-600 leading-relaxed whitespace-pre-line">
                  {description}
                </p>
              </div>
            )}

            {/* Tags */}
            {tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {tags.map((tag, i) => (
                  <span key={i} className="tag bg-surface-100 text-slate-500 text-xs">#{tag}</span>
                ))}
              </div>
            )}

            {/* Meta info grid */}
            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-surface-100">
              {product.sku && (
                <div>
                  <p className="text-xs font-body text-slate-400 mb-0.5">SKU</p>
                  <p className="text-sm font-mono font-medium text-slate-700">{product.sku}</p>
                </div>
              )}
              {product.weight && (
                <div>
                  <p className="text-xs font-body text-slate-400 mb-0.5">Weight</p>
                  <p className="text-sm font-body font-medium text-slate-700">{product.weight} kg</p>
                </div>
              )}
              {product.stock_quantity !== null && product.stock_quantity !== undefined && (
                <div>
                  <p className="text-xs font-body text-slate-400 mb-0.5">Stock</p>
                  <p className="text-sm font-body font-medium text-slate-700">{product.stock_quantity} units</p>
                </div>
              )}
              <div>
                <p className="text-xs font-body text-slate-400 mb-0.5">Type</p>
                <p className="text-sm font-body font-medium text-slate-700 capitalize">{product.type || "simple"}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky footer actions */}
        <div className="flex-shrink-0 flex items-center gap-3 px-5 sm:px-6 py-4 border-t border-surface-100 bg-white rounded-b-none sm:rounded-b-2xl">
          <button
            onClick={handleDelete}
            disabled={deleting}
            className="btn-danger flex-shrink-0"
          >
            {deleting ? (
              <svg className="animate-spin" width="14" height="14" viewBox="0 0 14 14" fill="none">
                <circle cx="7" cy="7" r="5.5" stroke="currentColor" strokeWidth="1.5" strokeDasharray="22" strokeDashoffset="8" />
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 3.5h10M4.5 3.5V2a.5.5 0 01.5-.5h4a.5.5 0 01.5.5v1.5M5.5 6.5v3.5M8.5 6.5v3.5M3 3.5l.8 8a1 1 0 001 .9h4.4a1 1 0 001-.9l.8-8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            )}
            Delete
          </button>

          <button
            onClick={() => { onClose(); onEdit(product); }}
            className="btn-primary flex-1 justify-center"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M11.5 1.5l1 1-8.5 8.5H2.5v-1.5l9-8z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Edit Product
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailModal;