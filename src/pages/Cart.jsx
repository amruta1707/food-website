import React, { useState, useEffect, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { OrderContext } from "./OrderContext";
import "./Cart.css";
import Footer from "./Footer";

function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();
  const { addOrder } = useContext(OrderContext);

  useEffect(() => {
    fetch("http://localhost:50001/cart")
      .then((res) => res.json())
      .then((data) => {
        const ratings = JSON.parse(localStorage.getItem("itemRatings")) || {};

        const withDetails = data.map(item => {
          const r = ratings[item.id];
          const avgRating = r && r.count > 0 ? (r.total / r.count).toFixed(1) : null;
          return {
            ...item,
            quantity: item.quantity || 1,
            avgRating
          };
        });

        setCartItems(withDetails);
      })
      .catch(err => console.error("Cart fetch error:", err));
  }, []);

  const handleAdd = (item) => {
    setCartItems(cartItems.map(x =>
      x.id === item.id ? { ...x, quantity: x.quantity + 1 } : x
    ));
  };

  const handleRemove = (item) => {
    const updated = cartItems
      .map(x => x.id === item.id ? { ...x, quantity: x.quantity - 1 } : x)
      .filter(x => x.quantity > 0);
    setCartItems(updated);
  };

  const handleOrderSingle = (item) => {
    addOrder(item);
    setCartItems(cartItems.filter(x => x.id !== item.id));
    navigate("/orders");
  };

  const filteredItems = cartItems.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      {/* NAVBAR */}
      <nav className="navbar">
        <ul className="nav-list">
          <li>
            <div className="logo-container">
              <img src="/image/hat2.png" alt="Logo" className="logo" />
              <span className="logo-text">RestFood</span>
            </div>
          </li>
          <li><Link to="/" className="nav-link"><button className="nav-button">HOME</button></Link></li>
          <li><Link to="/cart" className="nav-link"><button className="nav-button">Menu</button></Link></li>
          <li><Link to="/orders" className="nav-link"><button className="nav-button">Cart</button></Link></li>
          <li><Link to="/restaurants" className="nav-link"><button className="nav-button">Contact</button></Link></li>
          <li><Link to="/checkout" className="nav-link"><button className="nav-button">Login</button></Link></li>
        </ul>
      </nav>

      {/* VIDEO */}
      <div className="video-half">
        <video autoPlay muted loop playsInline className="half-background-video">
          <source src="/videos/video1.mp4" type="video/mp4" />
        </video>
        <div
          className="scroll-down-arrow"
          onClick={() => window.scrollBy({ top: window.innerHeight, behavior: "smooth" })}
        >
          &#x25BC;<span>Scroll Down</span>
        </div>
      </div>

      <h2 className="delicious-heading">🍽️ Delicious Food Awaits!</h2>

      {/* Search Bar */}
      <div className="search-container">
        <input
          type="text"
          placeholder="Search menu..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      {/* Item Grid */}
      <div className="cart-grid">
        {filteredItems.map(item => (
          <div key={item.id} className="cart-item-card">
            <img
              src={
                item.image.startsWith("/public")
                  ? item.image.replace("/public", "")
                  : item.image
              }
              alt={item.name}
              className="menu-image"
            />

            <div className="cart-info">
              <h4>{item.name}</h4>
              <p>Price: ${item.price.toFixed(2)}</p>
              <p>Discount: {item.discount}%</p>
              <p>Final: ${(item.price * (1 - item.discount / 100)).toFixed(2)}</p>

              {/* ⭐ Show average rating */}
              <p>
                Rating:{" "}
                {item.avgRating ? (
                  <>
                    <span style={{ color: "gold" }}>
                      {"★".repeat(Math.round(item.avgRating))}
                    </span>
                    <span style={{ color: "#ccc" }}>
                      {"★".repeat(5 - Math.round(item.avgRating))}
                    </span>
                    <span style={{ marginLeft: "5px" }}>
                      ({item.avgRating})
                    </span>
                  </>
                ) : (
                  <span>No ratings yet</span>
                )}
              </p>

              <div className="qty-buttons">
                <button onClick={() => handleRemove(item)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => handleAdd(item)}>+</button>
              </div>

              <button
                className="checkout-btn"
                onClick={() => handleOrderSingle(item)}
                style={{ marginTop: "15px", width: "100%" }}
              >
                Order This
              </button>
            </div>
          </div>
        ))}
      </div>

      <Footer />
    </div>
  );
}

export default Cart;
