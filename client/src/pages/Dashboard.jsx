import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  fetchProducts,
  fetchCategories,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../api/products";
import ProductCard from "../components/ProductCard";
import ProductRow from "../components/ProductRow";
import ProductModal from "../components/ProductModal";
import ProductDetailModal from "../components/ProductDetailModal";
import LoadingGrid from "../components/LoadingGrid";
import SearchBar from "../components/SearchBar";
import StatsBar from "../components/StatsBar";
import EmptyState from "../components/EmptyState";
import ErrorState from "../components/ErrorState";

const Dashboard = ({ onToast, externalModalTrigger, onExternalModalClose, onProductCountChange }) => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [view, setView] = useState("grid");
  const [modalOpen, setModalOpen] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [detailProduct, setDetailProduct] = useState(null); // for detail modal
  const searchTimer = useRef(null);

  // Handle "Add Product" from Navbar
  useEffect(() => {
    if (externalModalTrigger) {
      setEditProduct(null);
      setModalOpen(true);
      onExternalModalClose?.();
    }
  }, [externalModalTrigger, onExternalModalClose]);

  // Expose product count upward
  useEffect(() => {
    if (!loading && !error) onProductCountChange?.(products.length);
  }, [products, loading, error, onProductCountChange]);

  // ── Load products ────────────────────────────────────────
  const loadProducts = useCallback(async (searchTerm = "") => {
    setLoading(true);
    setError(null);
    try {
      const params = { per_page: 50 };
      if (searchTerm) params.search = searchTerm;
      const res = await fetchProducts(params);
      setProducts(res.data || []);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || err.message || "Failed to load products");
    } finally {
      setLoading(false);
    }
  }, []);

  const loadCategories = useCallback(async () => {
    try {
      const res = await fetchCategories();
      setCategories(res.data || []);
    } catch (_) {}
  }, []);

  useEffect(() => {
    loadProducts();
    loadCategories();
  }, [loadProducts, loadCategories]);

  // ── Debounced search ─────────────────────────────────────
  const handleSearch = (value) => {
    setSearch(value);
    clearTimeout(searchTimer.current);
    searchTimer.current = setTimeout(() => loadProducts(value), 450);
  };

  // ── CRUD ─────────────────────────────────────────────────
  const handleSave = async (data) => {
    if (editProduct) {
      const res = await updateProduct(editProduct.id, data);
      setProducts((prev) => prev.map((p) => (p.id === editProduct.id ? res.data : p)));
      onToast("Product updated successfully!", "success");
    } else {
      const res = await createProduct(data);
      setProducts((prev) => [res.data, ...prev]);
      onToast("Product created successfully!", "success");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteProduct(id);
      setProducts((prev) => prev.filter((p) => p.id !== id));
      onToast("Product deleted.", "info");
    } catch (err) {
      onToast(err.response?.data?.message || "Failed to delete product", "error");
    }
  };

  const openAdd = () => { setEditProduct(null); setModalOpen(true); };
  const openEdit = (product) => { setEditProduct(product); setModalOpen(true); };
  const closeModal = () => { setModalOpen(false); setEditProduct(null); };
  const openDetail = (product) => setDetailProduct(product);
  const closeDetail = () => setDetailProduct(null);

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      {/* Page header */}
      <div className="mb-6 sm:mb-8">
        <h1 className="font-display font-bold text-xl sm:text-2xl text-slate-900 mb-1">Product Catalog</h1>
        <p className="text-sm font-body text-slate-400">
          Manage and sync your WooCommerce products from one place.
        </p>
      </div>

      {/* Stats */}
      {!loading && !error && products.length > 0 && <StatsBar products={products} />}

      {/* Search + controls */}
      <SearchBar
        search={search}
        onSearch={handleSearch}
        onRefresh={() => loadProducts(search)}
        loading={loading}
        view={view}
        onViewChange={setView}
      />

      {/* Content */}
      {loading ? (
        <LoadingGrid count={8} />
      ) : error ? (
        <ErrorState message={error} onRetry={() => loadProducts(search)} />
      ) : products.length === 0 ? (
        <EmptyState search={search} onAddProduct={openAdd} />
      ) : view === "grid" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onEdit={openEdit}
              onDelete={handleDelete}
              onViewDetail={openDetail}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-3">
          <div className="hidden md:grid grid-cols-[3fr_1.5fr_1.5fr_1.5fr_auto] gap-4 px-5 py-2">
            <span className="text-xs font-body font-semibold text-slate-400 uppercase tracking-wider">Product</span>
            <span className="text-xs font-body font-semibold text-slate-400 uppercase tracking-wider">Category</span>
            <span className="text-xs font-body font-semibold text-slate-400 uppercase tracking-wider text-right">Price</span>
            <span className="text-xs font-body font-semibold text-slate-400 uppercase tracking-wider text-center">Status</span>
            <span className="text-xs font-body font-semibold text-slate-400 uppercase tracking-wider">Actions</span>
          </div>
          {products.map((product) => (
            <ProductRow
              key={product.id}
              product={product}
              onEdit={openEdit}
              onDelete={handleDelete}
              onViewDetail={openDetail}
            />
          ))}
        </div>
      )}

      {!loading && !error && products.length > 0 && (
        <div className="mt-8 text-center">
          <p className="text-xs font-body text-slate-300">
            Showing {products.length} product{products.length !== 1 ? "s" : ""}
            {search && ` matching "${search}"`}
          </p>
        </div>
      )}

      {/* Add / Edit modal */}
      <ProductModal
        isOpen={modalOpen}
        onClose={closeModal}
        onSave={handleSave}
        categories={categories}
        editProduct={editProduct}
      />

      {/* Detail view modal */}
      {detailProduct && (
        <ProductDetailModal
          product={detailProduct}
          onClose={closeDetail}
          onEdit={openEdit}
          onDelete={handleDelete}
        />
      )}
    </main>
  );
};

export default Dashboard;