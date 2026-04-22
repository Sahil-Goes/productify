import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  timeout: 15000,
  headers: { "Content-Type": "application/json" },
});

// ─── Products ─────────────────────────────────────────────────────────────────
export const fetchProducts = async (params = {}) => {
  const res = await api.get("/products", { params });
  return res.data;
};

export const fetchProduct = async (id) => {
  const res = await api.get(`/products/${id}`);
  return res.data;
};

export const createProduct = async (productData) => {
  const res = await api.post("/products", productData);
  return res.data;
};

export const updateProduct = async (id, productData) => {
  const res = await api.put(`/products/${id}`, productData);
  return res.data;
};

export const deleteProduct = async (id) => {
  const res = await api.delete(`/products/${id}`);
  return res.data;
};

// ─── Categories ───────────────────────────────────────────────────────────────
export const fetchCategories = async () => {
  const res = await api.get("/categories");
  return res.data;
};

export default api;