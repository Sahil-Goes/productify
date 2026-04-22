# Productify — Product Information Management

A modern PIM (Product Information Management) system built for WooCommerce, built as a hackathon project.

---

## 📦 Tech Stack

| Layer     | Technology                     |
|-----------|-------------------------------|
| Frontend  | React 18 + Vite               |
| Styling   | Tailwind CSS 3                |
| Backend   | Node.js + Express             |
| API       | WooCommerce REST API v3       |
| HTTP      | Axios                         |

---

## 📁 Folder Structure

```
productify/
├── client/                    # React + Vite frontend
│   ├── src/
│   │   ├── api/
│   │   │   └── products.js    # Axios API calls to backend
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProductCard.jsx
│   │   │   ├── ProductRow.jsx
│   │   │   ├── ProductModal.jsx
│   │   │   ├── SearchBar.jsx
│   │   │   ├── StatsBar.jsx
│   │   │   ├── LoadingGrid.jsx
│   │   │   ├── EmptyState.jsx
│   │   │   ├── ErrorState.jsx
│   │   │   └── Toast.jsx
│   │   ├── pages/
│   │   │   └── Dashboard.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
└── server/
    ├── index.js               # Express server + WooCommerce routes
    ├── .env.example           # Environment variable template
    └── package.json
```

---

## ⚙️ Environment Variables Setup

### Step 1 — Get WooCommerce API Keys

1. Log in to your WordPress admin
2. Go to: **WooCommerce → Settings → Advanced → REST API**
3. Click **Add key**
4. Set:
   - **Description**: Productify PIM
   - **User**: Admin user
   - **Permissions**: Read/Write
5. Click **Generate API key**
6. Copy the **Consumer Key** and **Consumer Secret** (shown only once!)

### Step 2 — Create the `.env` file

In the `server/` directory:

```bash
cp .env.example .env
```

Then edit `server/.env`:

```env
PORT=5000
BASE_URL=https://your-woocommerce-site.com
CONSUMER_KEY=ck_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
CONSUMER_SECRET=cs_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

> ⚠️ **NEVER commit `.env` to version control. It contains your API secrets.**

---

## 🚀 Setup & Run Instructions

### Prerequisites

- **Node.js** v18 or higher
- **npm** v9 or higher
- A live WooCommerce store with REST API enabled

---

### Step 1 — Install Backend Dependencies

```bash
cd productify/server
npm install
```

### Step 2 — Configure Environment

```bash
cp .env.example .env
# Edit .env with your WooCommerce credentials
```

### Step 3 — Install Frontend Dependencies

```bash
cd ../client
npm install
```

---

### Step 4 — Run the Backend

```bash
cd server
npm run dev       # Development (with nodemon auto-reload)
# or
npm start         # Production
```

The Express server starts at: **http://localhost:5000**

---

### Step 5 — Run the Frontend

In a **new terminal**:

```bash
cd client
npm run dev
```

The React app starts at: **http://localhost:5173**

---

## 🌐 API Routes (Express Backend)

| Method | Route          | Description                     |
|--------|----------------|---------------------------------|
| GET    | /products      | Fetch all products from WooCommerce |
| GET    | /products/:id  | Fetch a single product          |
| POST   | /products      | Create a new product            |
| PUT    | /products/:id  | Update an existing product      |
| DELETE | /products/:id  | Delete a product (permanent)    |
| GET    | /categories    | Fetch product categories        |
| GET    | /health        | Server health check             |

---

## ✨ Features

- **Product Dashboard** — Grid and List view with search
- **Stats Bar** — Total, Published, Drafts, Average Price
- **Add Product** — Form with name, price, category, description, status
- **Edit Product** — In-place editing via modal
- **Delete Product** — With confirmation prompt
- **Live Search** — Debounced search against WooCommerce API
- **Loading States** — Skeleton cards while fetching
- **Error Handling** — Friendly error messages with retry
- **Toast Notifications** — Success/error/info feedback
- **Responsive** — Works on mobile, tablet, desktop

---

## 🔧 Troubleshooting

### CORS errors
The Express server has CORS enabled. Make sure you're accessing the frontend via `http://localhost:5173` (Vite proxy handles API calls).

### "Failed to fetch products"
- Check your `.env` values are correct
- Ensure `BASE_URL` does **not** have a trailing slash
- Verify WooCommerce REST API is enabled (WooCommerce → Settings → Advanced → REST API)
- Confirm your API keys have **Read/Write** permission

### SSL / HTTPS issues
If your WooCommerce store uses a self-signed certificate in development, you may need to add to `server/index.js`:
```js
process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0"; // Dev only!
```

---

## 📝 Notes

- All API calls go through the Express backend — keys are never exposed to the browser
- The Vite dev server proxies `/api/*` → `http://localhost:5000/*`
- Categories are autocompleted from your existing WooCommerce categories
- If you type a new category name, it will be created automatically in WooCommerce