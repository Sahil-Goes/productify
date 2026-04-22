import React, { useState, useEffect } from "react";

const EMPTY_FORM = {
  name: "",
  regular_price: "",
  description: "",
  short_description: "",
  status: "publish",
  categoryName: "",
};

const ProductModal = ({ isOpen, onClose, onSave, categories, editProduct }) => {
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState({});

  const isEdit = Boolean(editProduct);

  useEffect(() => {
    if (isOpen) {
      if (editProduct) {
        const stripHtml = (html) => {
          const tmp = document.createElement("div");
          tmp.innerHTML = html || "";
          return tmp.textContent || tmp.innerText || "";
        };
        setForm({
          name: editProduct.name || "",
          regular_price: editProduct.regular_price || editProduct.price || "",
          description: stripHtml(editProduct.description) || "",
          short_description: stripHtml(editProduct.short_description) || "",
          status: editProduct.status || "publish",
          categoryName: editProduct.categories?.[0]?.name || "",
        });
      } else {
        setForm(EMPTY_FORM);
      }
      setErrors({});
    }
  }, [isOpen, editProduct]);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Product name is required";
    if (form.regular_price && isNaN(parseFloat(form.regular_price))) e.regular_price = "Must be a valid number";
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setSaving(true);
    try {
      // Find matching category or use name as-is
      let catPayload = [];
      if (form.categoryName.trim()) {
        const match = categories.find(
          (c) => c.name.toLowerCase() === form.categoryName.toLowerCase()
        );
        if (match) catPayload = [{ id: match.id }];
        else catPayload = [{ name: form.categoryName.trim() }];
      }

      await onSave({
        name: form.name.trim(),
        regular_price: form.regular_price || "0",
        description: form.description,
        short_description: form.short_description,
        status: form.status,
        categories: catPayload,
      });

      onClose();
    } catch (err) {
      setErrors({ submit: err.response?.data?.message || err.message || "Something went wrong" });
    } finally {
      setSaving(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 modal-backdrop animate-fade-in"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-xl animate-slide-up max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-surface-100">
          <div>
            <h2 className="font-display font-bold text-lg text-slate-900">
              {isEdit ? "Edit Product" : "Add New Product"}
            </h2>
            <p className="text-xs font-body text-slate-400 mt-0.5">
              {isEdit ? "Update product details" : "Fill in the details to create a new product"}
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-xl hover:bg-surface-100 text-slate-400 hover:text-slate-600 transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {errors.submit && (
            <div className="p-3 bg-red-50 border border-red-100 rounded-xl text-sm font-body text-red-600">
              {errors.submit}
            </div>
          )}

          {/* Name */}
          <div>
            <label className="block text-sm font-body font-medium text-slate-700 mb-1.5">
              Product Name <span className="text-red-400">*</span>
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. Premium Wireless Headphones"
              className={`input-field ${errors.name ? "border-red-300 focus:ring-red-400/20 focus:border-red-400" : ""}`}
            />
            {errors.name && <p className="mt-1 text-xs text-red-500 font-body">{errors.name}</p>}
          </div>

          {/* Price + Status row */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-body font-medium text-slate-700 mb-1.5">Regular Price (₹)</label>
              <input
                type="number"
                name="regular_price"
                value={form.regular_price}
                onChange={handleChange}
                placeholder="0.00"
                min="0"
                step="0.01"
                className={`input-field ${errors.regular_price ? "border-red-300" : ""}`}
              />
              {errors.regular_price && <p className="mt-1 text-xs text-red-500 font-body">{errors.regular_price}</p>}
            </div>
            <div>
              <label className="block text-sm font-body font-medium text-slate-700 mb-1.5">Status</label>
              <select name="status" value={form.status} onChange={handleChange} className="input-field">
                <option value="publish">Published</option>
                <option value="draft">Draft</option>
                <option value="private">Private</option>
              </select>
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-body font-medium text-slate-700 mb-1.5">Category</label>
            <input
              type="text"
              name="categoryName"
              value={form.categoryName}
              onChange={handleChange}
              placeholder="e.g. Electronics"
              list="category-suggestions"
              className="input-field"
            />
            {categories.length > 0 && (
              <datalist id="category-suggestions">
                {categories.map((c) => (
                  <option key={c.id} value={c.name} />
                ))}
              </datalist>
            )}
          </div>

          {/* Short Description */}
          <div>
            <label className="block text-sm font-body font-medium text-slate-700 mb-1.5">Short Description</label>
            <textarea
              name="short_description"
              value={form.short_description}
              onChange={handleChange}
              placeholder="A brief summary shown in product listings..."
              rows={2}
              className="input-field resize-none"
            />
          </div>

          {/* Full Description */}
          <div>
            <label className="block text-sm font-body font-medium text-slate-700 mb-1.5">Full Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Detailed product description..."
              rows={4}
              className="input-field resize-none"
            />
          </div>
        </form>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-surface-100 bg-surface-50 rounded-b-2xl">
          <button type="button" onClick={onClose} className="btn-secondary text-sm">
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={saving}
            className="btn-primary text-sm disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {saving ? (
              <>
                <svg className="animate-spin" width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <circle cx="7" cy="7" r="5.5" stroke="white" strokeWidth="1.5" strokeDasharray="22" strokeDashoffset="8" />
                </svg>
                {isEdit ? "Saving..." : "Creating..."}
              </>
            ) : (
              <>
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  {isEdit
                    ? <path d="M11.5 1.5l1 1-8.5 8.5H2.5v-1.5l9-8z" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    : <path d="M7 1v12M1 7h12" stroke="white" strokeWidth="2" strokeLinecap="round" />
                  }
                </svg>
                {isEdit ? "Save Changes" : "Create Product"}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;