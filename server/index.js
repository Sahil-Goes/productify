require("dotenv").config();
const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// WooCommerce API base
const wooApi = axios.create({
  baseURL: `${process.env.BASE_URL}/wp-json/wc/v3`,
});

// Helper: attach auth params
const authParams = {
  consumer_key: process.env.CONSUMER_KEY,
  consumer_secret: process.env.CONSUMER_SECRET,
};

// ─── GET /products ─────────────────────────────────────────
app.get("/products", async (req, res) => {
  try {
    const { page = 1, per_page = 20, search = "" } = req.query;

    const response = await wooApi.get("/products", {
      params: {
        ...authParams,
        page,
        per_page,
        ...(search && { search }),
      },
    });

    res.json({
      success: true,
      data: response.data,
      total: parseInt(response.headers["x-wp-total"] || 0),
      totalPages: parseInt(response.headers["x-wp-totalpages"] || 1),
    });
  } catch (error) {
    console.error("Error fetching products:", error.response?.data || error.message);

    res.status(500).json({
      success: false,
      message: "Failed to fetch products",
      error: error.response?.data || error.message,
    });
  }
});

// ─── GET /products/:id ─────────────────────────────────────
app.get("/products/:id", async (req, res) => {
  try {
    const response = await wooApi.get(`/products/${req.params.id}`, {
      params: authParams,
    });

    res.json({ success: true, data: response.data });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch product",
      error: error.response?.data || error.message,
    });
  }
});

// ─── POST /products ────────────────────────────────────────
app.post("/products", async (req, res) => {
  try {
    const {
      name,
      regular_price,
      description,
      short_description,
      categories,
      status,
    } = req.body;

    if (!name) {
      return res.status(400).json({
        success: false,
        message: "Product name is required",
      });
    }

    const productData = {
      name,
      regular_price: regular_price || "0",
      description: description || "",
      short_description: short_description || "",
      status: status || "publish",
      categories: categories || [],
      type: "simple",
    };

    const response = await wooApi.post("/products", productData, {
      params: authParams,
    });

    res.status(201).json({ success: true, data: response.data });
  } catch (error) {
    console.error("Error creating product:", error.response?.data || error.message);

    res.status(500).json({
      success: false,
      message: "Failed to create product",
      error: error.response?.data || error.message,
    });
  }
});

// ─── PUT /products/:id ─────────────────────────────────────
app.put("/products/:id", async (req, res) => {
  try {
    const response = await wooApi.put(`/products/${req.params.id}`, req.body, {
      params: authParams,
    });

    res.json({ success: true, data: response.data });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update product",
      error: error.response?.data || error.message,
    });
  }
});

// ─── DELETE /products/:id ──────────────────────────────────
app.delete("/products/:id", async (req, res) => {
  try {
    await wooApi.delete(`/products/${req.params.id}`, {
      params: {
        ...authParams,
        force: true,
      },
    });

    res.json({ success: true, message: "Product deleted successfully" });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete product",
      error: error.response?.data || error.message,
    });
  }
});

// ─── GET /categories ───────────────────────────────────────
app.get("/categories", async (req, res) => {
  try {
    const response = await wooApi.get("/products/categories", {
      params: {
        ...authParams,
        per_page: 100,
      },
    });

    res.json({ success: true, data: response.data });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch categories",
      error: error.response?.data || error.message,
    });
  }
});

// ─── HEALTH CHECK ──────────────────────────────────────────
app.get("/health", (req, res) => {
  res.json({ status: "ok", message: "Server running" });
});

// ─── START SERVER ──────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀 Server running on http://localhost:${PORT}`);
  console.log(`WooCommerce URL: ${process.env.BASE_URL}\n`);
});