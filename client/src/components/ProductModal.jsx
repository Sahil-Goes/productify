import React, { useState, useEffect, useRef } from "react";
import { uploadImage } from "../api/products";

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
  const [images, setImages] = useState([]); // [{ src, id?, preview? }]
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const fileInputRef = useRef(null);
  const isEdit = Boolean(editProduct);

  const stripHtml = (html) => {
    const tmp = document.createElement("div");
    tmp.innerHTML = html || "";
    return tmp.textContent || tmp.innerText || "";
  };

  useEffect(() => {
    if (isOpen) {
      if (editProduct) {
        setForm({
          name: editProduct.name || "",
          regular_price: editProduct.regular_price || editProduct.price || "",
          description: stripHtml(editProduct.description) || "",
          short_description: stripHtml(editProduct.short_description) || "",
          status: editProduct.status || "publish",
          categoryName: editProduct.categories?.[0]?.name || "",
        });
        setImages(editProduct.images?.map((img) => ({ src: img.src, id: img.id })) || []);
      } else {
        setForm(EMPTY_FORM);
        setImages([]);
      }
      setErrors({});
      setUploadError("");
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

  const handleFileSelect = async (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    setUploadError("");
    setUploading(true);

    for (const file of files) {
      try {
        const result = await uploadImage(file);
        if (result.success) {
          setImages((prev) => [...prev, { src: result.url, id: result.id }]);
        } else {
          setUploadError(result.message || "Upload failed");
        }
      } catch (err) {
        const msg = err.response?.data?.message || err.message || "Upload failed";
        setUploadError(msg);
      }
    }
    setUploading(false);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const removeImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files).filter((f) => f.type.startsWith("image/"));
    if (files.length) {
      const fakeEvent = { target: { files } };
      handleFileSelect(fakeEvent);
    }
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setSaving(true);
    try {
      let catPayload = [];
      if (form.categoryName.trim()) {
        const match = categories.find((c) => c.name.toLowerCase() === form.categoryName.toLowerCase());
        catPayload = match ? [{ id: match.id }] : [{ name: form.categoryName.trim() }];
      }

      await onSave({
        name: form.name.trim(),
        regular_price: form.regular_price || "0",
        description: form.description,
        short_description: form.short_description,
        status: form.status,
        categories: catPayload,
        images: images.map((img) => ({ src: img.src, ...(img.id && { id: img.id }) })),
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
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 modal-backdrop animate-fade-in"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="bg-white rounded-t-3xl sm:rounded-2xl shadow-2xl w-full sm:max-w-xl animate-slide-up max-h-[95vh] sm:max-h-[90vh] flex flex-col">
        {/* Mobile drag handle */}
        <div className="sm:hidden flex justify-center pt-3 pb-1">
          <div className="w-10 h-1 bg-surface-200 rounded-full" />
        </div>

        {/* Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 sm:py-5 border-b border-surface-100">
          <div>
            <h2 className="font-display font-bold text-base sm:text-lg text-slate-900">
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

        {/* Scrollable form body */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 space-y-4">
          {errors.submit && (
            <div className="p-3 bg-red-50 border border-red-100 rounded-xl text-sm font-body text-red-600">
              {errors.submit}
            </div>
          )}

          {/* Image Upload Zone */}
          <div>
            <label className="block text-sm font-body font-medium text-slate-700 mb-2">
              Product Images
            </label>

            {/* Drop zone */}
            <div
              onDrop={handleDrop}
              onDragOver={(e) => e.preventDefault()}
              onClick={() => fileInputRef.current?.click()}
              className="relative border-2 border-dashed border-surface-200 hover:border-brand-300 rounded-xl p-4 text-center cursor-pointer transition-colors group bg-surface-50 hover:bg-brand-50/30"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handleFileSelect}
                className="hidden"
              />
              {uploading ? (
                <div className="flex flex-col items-center gap-2 py-2">
                  <svg className="animate-spin text-brand-500" width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" strokeDasharray="42" strokeDashoffset="14" />
                  </svg>
                  <p className="text-sm font-body text-brand-600 font-medium">Uploading to WordPress...</p>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-1.5 py-1">
                  <div className="w-10 h-10 rounded-xl bg-brand-50 group-hover:bg-brand-100 flex items-center justify-center transition-colors">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="text-brand-500">
                      <path d="M10 13V3M6 7l4-4 4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M3 14v1a2 2 0 002 2h10a2 2 0 002-2v-1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                  </div>
                  <p className="text-sm font-body font-medium text-slate-600">
                    <span className="text-brand-600">Click to upload</span> or drag & drop
                  </p>
                  <p className="text-xs font-body text-slate-400">PNG, JPG, WEBP up to 10MB</p>
                </div>
              )}
            </div>

            {uploadError && (
              <p className="mt-1.5 text-xs font-body text-amber-600 bg-amber-50 border border-amber-100 rounded-lg px-3 py-2">
                ⚠️ {uploadError}
              </p>
            )}

            {/* Image previews */}
            {images.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-3">
                {images.map((img, idx) => (
                  <div key={idx} className="relative group/img w-16 h-16 rounded-xl overflow-hidden border border-surface-200 bg-surface-100">
                    <img src={img.src} alt="" className="w-full h-full object-cover" />
                    <button
                      onClick={(e) => { e.stopPropagation(); removeImage(idx); }}
                      className="absolute inset-0 bg-black/50 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center"
                    >
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M1 1l12 12M13 1L1 13" stroke="white" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    </button>
                    {idx === 0 && (
                      <span className="absolute bottom-0 left-0 right-0 text-center text-white text-[9px] font-body font-bold bg-brand-600/80 py-0.5">
                        MAIN
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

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
              <label className="block text-sm font-body font-medium text-slate-700 mb-1.5">Price (₹)</label>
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
                {categories.map((c) => <option key={c.id} value={c.name} />)}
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
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 px-5 sm:px-6 py-4 border-t border-surface-100 bg-surface-50 rounded-b-2xl">
          <button type="button" onClick={onClose} className="btn-secondary text-sm flex-1 sm:flex-none justify-center">
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={saving || uploading}
            className="btn-primary text-sm flex-1 sm:flex-none justify-center disabled:opacity-60 disabled:cursor-not-allowed"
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