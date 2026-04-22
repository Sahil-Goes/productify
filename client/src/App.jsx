import React, { useState, useCallback } from "react";
import Navbar from "./components/Navbar";
import Toast from "./components/Toast";
import Dashboard from "./pages/Dashboard";

let toastId = 0;

function App() {
  const [toasts, setToasts] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [productCount, setProductCount] = useState(null);

  const addToast = useCallback((message, type = "info") => {
    const id = ++toastId;
    setToasts((prev) => [...prev, { id, message, type }]);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <div className="min-h-screen bg-surface-50">
      <Navbar
        onAddProduct={() => setModalOpen(true)}
        productCount={productCount}
      />
      <Dashboard
        onToast={addToast}
        externalModalTrigger={modalOpen}
        onExternalModalClose={() => setModalOpen(false)}
        onProductCountChange={setProductCount}
      />
      <Toast toasts={toasts} onRemove={removeToast} />
    </div>
  );
}

export default App;