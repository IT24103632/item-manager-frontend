import React, { useState, useEffect } from "react";
import "./ItemForm.css";

const initialState = {
  name: "",
  description: "",
  price: "",
  category: "",
  quantity: "",
  // 👇 ADD YOUR NEW FIELD HERE too
  // status: "",
};

function ItemForm({ editingItem, onSubmit, onCancel }) {
  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingItem) {
      setFormData({
        name: editingItem.name || "",
        description: editingItem.description || "",
        price: editingItem.price || "",
        category: editingItem.category || "",
        quantity: editingItem.quantity || "",
        // status: editingItem.status || "",
      });
    } else {
      setFormData(initialState);
    }
  }, [editingItem]);

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.description.trim()) newErrors.description = "Description is required";
    if (!formData.price || isNaN(formData.price)) newErrors.price = "Valid price is required";
    if (!formData.category.trim()) newErrors.category = "Category is required";
    if (!formData.quantity || isNaN(formData.quantity)) newErrors.quantity = "Valid quantity is required";
    return newErrors;
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    onSubmit(formData);
  };

  return (
    <div className="item-form">
      <h2>{editingItem ? "✏️ Edit Item" : "➕ Add New Item"}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Item Name *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="e.g. Laptop"
          />
          {errors.name && <span className="error">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label>Description *</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter item description..."
            rows={3}
          />
          {errors.description && <span className="error">{errors.description}</span>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Price (Rs.) *</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="0.00"
              min="0"
            />
            {errors.price && <span className="error">{errors.price}</span>}
          </div>

          <div className="form-group">
            <label>Quantity *</label>
            <input
              type="number"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              placeholder="0"
              min="0"
            />
            {errors.quantity && <span className="error">{errors.quantity}</span>}
          </div>
        </div>

        <div className="form-group">
          <label>Category *</label>
          <input
            type="text"
            name="category"
            value={formData.category}
            onChange={handleChange}
            placeholder="e.g. Electronics"
          />
          {errors.category && <span className="error">{errors.category}</span>}
        </div>

        {/* 👇 ADD YOUR NEW FIELD INPUT HERE */}
        {/* Example:
        <div className="form-group">
          <label>Status</label>
          <select name="status" value={formData.status} onChange={handleChange}>
            <option value="available">Available</option>
            <option value="out of stock">Out of Stock</option>
          </select>
        </div>
        */}

        <div className="form-buttons">
          <button type="submit" className="btn btn-success">
            {editingItem ? "Update Item" : "Create Item"}
          </button>
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default ItemForm;
