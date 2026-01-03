import React, { useEffect, useState } from "react";
import "../styles/main.css";

export default function Menu() {
  const [menu, setMenu] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedItem, setSelectedItem] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [invoice, setInvoice] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch categories from database
  useEffect(() => {
    fetch("http://localhost:5000/api/categories")
      .then((res) => res.json())
      .then((data) => {
        setCategories(data);
      })
      .catch((err) => {
        console.error("Error fetching categories:", err);
      });
  }, []);

  // Fetch menu items from database
  useEffect(() => {
    setLoading(true);
    const url = selectedCategory === "all" 
      ? "http://localhost:5000/api/menu"
      : `http://localhost:5000/api/menu/category/${selectedCategory}`;

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch menu");
        return res.json();
      })
      .then((data) => {
        if (data && data.length > 0) {
          setMenu(data);
        } else {
          setMenu([]);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching menu:", err);
        setError("Failed to load menu. Please try again later.");
        setLoading(false);
      });
  }, [selectedCategory]);

  // Fetch item details with ingredients
  const viewItemDetails = async (itemId) => {
    try {
      const res = await fetch(`http://localhost:5000/api/menu/${itemId}`);
      if (!res.ok) throw new Error("Failed to fetch item details");
      const data = await res.json();
      setSelectedItem(data);
      setShowModal(true);
    } catch (err) {
      console.error("Error fetching item details:", err);
      alert("Failed to load item details");
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedItem(null);
  };

  const addToInvoice = (item) => {
    setInvoice((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, qty: i.qty + 1 } : i
        );
      } else {
        return [...prev, { ...item, qty: 1 }];
      }
    });
  };

  const removeFromInvoice = (id) => {
    setInvoice((prev) => {
      const updated = prev
        .map((i) =>
          i.id === id ? { ...i, qty: i.qty - 1 } : i
        )
        .filter((i) => i.qty > 0);
      return updated;
    });
  };

  const total = invoice.reduce((acc, item) => acc + item.price * item.qty, 0);

  if (loading) {
    return <div className="menu-page"><p>Loading menu...</p></div>;
  }

  if (error) {
    return <div className="menu-page"><p className="error">{error}</p></div>;
  }

  return (
    <div className="menu-page">
      <h1 className="menu-title">Our Delicious Menu</h1>

      {/* Category Filter */}
      <div className="category-filter">
        <button 
          className={`category-btn ${selectedCategory === "all" ? "active" : ""}`}
          onClick={() => setSelectedCategory("all")}
        >
          All Items
        </button>
        {categories.map((category) => (
          <button
            key={category.id}
            className={`category-btn ${selectedCategory === category.id ? "active" : ""}`}
            onClick={() => setSelectedCategory(category.id)}
          >
            {category.name}
          </button>
        ))}
      </div>

      {/* Menu Grid */}
      <div className="menu-grid">
        {menu.length === 0 ? (
          <p>No items available in this category.</p>
        ) : (
          menu.map((item) => (
            <div key={item.id} className="menu-card">
              <img src={item.image} alt={item.name} className="menu-image" />
              <h3>{item.name}</h3>
              <p>{item.description}</p>
              <p className="price">${Number(item.price).toFixed(2)}</p>
              {item.category_name && (
                <span className="category-badge">{item.category_name}</span>
              )}
              <div className="menu-actions">
                <button 
                  onClick={() => viewItemDetails(item.id)} 
                  className="info-btn"
                  type="button"
                >
                  View Info
                </button>
                <button 
                  onClick={() => addToInvoice(item)} 
                  className="add-btn"
                  type="button"
                >
                  Add
                </button>
                <button 
                  onClick={() => removeFromInvoice(item.id)} 
                  className="remove-btn"
                  type="button"
                >
                  Remove
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Item Details Modal */}
      {showModal && selectedItem && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={closeModal} type="button">
              ×
            </button>
            <h2>{selectedItem.name}</h2>
            <img 
              src={selectedItem.image} 
              alt={selectedItem.name} 
              className="modal-image"
            />
            <p className="modal-description">{selectedItem.description}</p>
            <p className="modal-price">${Number(selectedItem.price).toFixed(2)}</p>
            
            {selectedItem.ingredients && selectedItem.ingredients.length > 0 ? (
              <div className="ingredients-section">
                <h3>Ingredients:</h3>
                <ul className="ingredients-list">
                  {selectedItem.ingredients.map((ingredient) => (
                    <li 
                      key={ingredient.id} 
                      className={ingredient.is_allergen ? 'allergen' : ''}
                    >
                      <span>{ingredient.ingredient_name}</span>
                      {ingredient.is_allergen && (
                        <span className="allergen-badge">Allergen</span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <p>No ingredient information available.</p>
            )}

            <button 
              className="add-btn modal-add-btn" 
              onClick={() => {
                addToInvoice(selectedItem);
                closeModal();
              }}
              type="button"
            >
              Add to Cart
            </button>
          </div>
        </div>
      )}

      {/* Invoice Section */}
      <div className="invoice-section">
        <h2>Invoice</h2>
        {invoice.length === 0 ? (
          <p>No items added yet.</p>
        ) : (
          <>
            <ul>
              {invoice.map((item) => (
                <li key={item.id}>
                  {item.name} × {item.qty} — $
                  {(item.price * item.qty).toFixed(2)}
                </li>
              ))}
            </ul>
            <hr />
            <h3>Total: ${total.toFixed(2)}</h3>
          </>
        )}
      </div>
    </div>
  );
}