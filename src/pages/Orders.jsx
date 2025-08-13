import React, { useContext, useEffect } from "react";
import { OrderContext } from "./OrderContext";
import { Link } from "react-router-dom";
import './Orders.css';
import Footer from "./Footer";

function Orders() {
  const { orders, clearOrders, removeOrder } = useContext(OrderContext);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const calculateFinalPrice = (item) => {
    const price = Number(item.price) || 0;
    const discount = Number(item.discount) || 0;
    const quantity = Number(item.quantity) || 1;
    return price * (1 - discount / 100) * quantity;
  };

  const totalBill = orders.reduce((sum, item) => sum + calculateFinalPrice(item), 0);

  return (
    <>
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
          <li><Link to="/login" className="nav-link"><button className="nav-button">Login</button></Link></li>
        </ul>
      </nav>

      <div className="orders-page">
        <h2 className="order-heading">📦 Your Orders</h2>
        {orders.length === 0 ? (
          <p style={{ textAlign: 'center' }}>No orders yet.</p>
        ) : (
          <>
            <div className="orders-grid">
              {orders.map((item) => (
                <div key={item.id} className="order-card">
                  <img src={item.image?.replace('/public', '')} alt={item.name} />
                  <div className="order-details">
                    <h4>{item.name}</h4>
                    <p>Price: ${item.price !== undefined ? Number(item.price).toFixed(2) : "0.00"}</p>
                    <p>Discount: {item.discount !== undefined ? item.discount : 0}%</p>
                    <p>Quantity: {item.quantity !== undefined ? item.quantity : 1}</p>
                    <p>Final: ${calculateFinalPrice(item).toFixed(2)}</p>
                  </div>
                  <button
                    className="remove-item-btn"
                    onClick={() => removeOrder(item.id)}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className="order-summary">
              <h3>Total Bill: ${totalBill.toFixed(2)}</h3>

              <div className="order-buttons-top">
                <Link to="/cart">
                  <button className="back-to-cart-btn">Back to Menu</button>
                </Link>
                <button className="clear-orders-btn" onClick={clearOrders}>
                  Clear Orders
                </button>
              </div>

              <Link to="/check">
                <button className="checkout-btn">Proceed to Checkout</button>
              </Link>
            </div>
          </>
        )}
      </div>
      <Footer />
    </>
  );
}

export default Orders;
