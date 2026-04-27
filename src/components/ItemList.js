import React from "react";
import "./ItemList.css";

function ItemList({ items, onEdit, onDelete }) {
  if (items.length === 0) {
    return (
      <div className="empty-state">
        <h2>No items found</h2>
        <p>Click "Add New Item" to get started!</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="list-title">All Items ({items.length})</h2>
      <div className="item-grid">
        {items.map((item) => (
          <div key={item._id} className="item-card">
            <div className="item-header">
              <h3>{item.name}</h3>
              <span className="item-category">{item.category}</span>
            </div>
            <p className="item-description">{item.description}</p>
            <div className="item-details">
              <span className="item-price">💰 Rs. {item.price}</span>
              <span className="item-quantity">📦 Qty: {item.quantity}</span>
            </div>
            {/* 👇 ADD NEW FIELD DISPLAY HERE */}

            <div className="item-actions">
              <button className="btn btn-warning" onClick={() => onEdit(item)}>
                ✏️ Edit
              </button>
              <button className="btn btn-danger" onClick={() => onDelete(item._id)}>
                🗑️ Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ItemList;
