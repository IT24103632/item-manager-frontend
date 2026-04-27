import React, { useState, useEffect } from "react";
import axios from "axios";
import ItemList from "./components/ItemList";
import ItemForm from "./components/ItemForm";
import "./App.css";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

function App() {
  const [items, setItems] = useState([]);
  const [editingItem, setEditingItem] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const fetchItems = async () => {
    try {
      const res = await axios.get(`${API_URL}/api/items`);
      setItems(res.data);
    } catch (err) {
      console.error("Error fetching items:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const showMessage = (msg) => {
    setMessage(msg);
    setTimeout(() => setMessage(""), 3000);
  };

  const handleCreate = async (formData) => {
    try {
      await axios.post(`${API_URL}/api/items`, formData);
      fetchItems();
      setShowForm(false);
      showMessage("✅ Item created successfully!");
    } catch (err) {
      console.error("Error creating item:", err);
    }
  };

  const handleUpdate = async (id, formData) => {
    try {
      await axios.put(`${API_URL}/api/items/${id}`, formData);
      fetchItems();
      setEditingItem(null);
      setShowForm(false);
      showMessage("✅ Item updated successfully!");
    } catch (err) {
      console.error("Error updating item:", err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this item?")) return;
    try {
      await axios.delete(`${API_URL}/api/items/${id}`);
      fetchItems();
      showMessage("🗑️ Item deleted successfully!");
    } catch (err) {
      console.error("Error deleting item:", err);
    }
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setShowForm(true);
  };

  const handleCancel = () => {
    setEditingItem(null);
    setShowForm(false);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>📦 Item Manager</h1>
        <button
          className="btn btn-primary"
          onClick={() => {
            setEditingItem(null);
            setShowForm(true);
          }}
        >
          + Add New Item
        </button>
      </header>

      {message && <div className="message">{message}</div>}

      {showForm && (
        <div className="modal-overlay">
          <div className="modal">
            <ItemForm
              editingItem={editingItem}
              onSubmit={editingItem ? (data) => handleUpdate(editingItem._id, data) : handleCreate}
              onCancel={handleCancel}
            />
          </div>
        </div>
      )}

      <main className="app-main">
        {loading ? (
          <div className="loading">Loading items...</div>
        ) : (
          <ItemList items={items} onEdit={handleEdit} onDelete={handleDelete} />
        )}
      </main>
    </div>
  );
}

export default App;
