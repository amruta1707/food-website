import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { OrderContext } from "./OrderContext";
import "./Check.css";

function Check() {
  const { orders, clearOrders } = useContext(OrderContext);

  const [address, setAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [promoCode, setPromoCode] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState(null);

  const [itemRatings, setItemRatings] = useState({});
  const [ratingSaved, setRatingSaved] = useState(false);

  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCVC, setCardCVC] = useState("");
  const [paypalEmail, setPaypalEmail] = useState("");

  const navigate = useNavigate();

  const subtotal = orders.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = promoCode === "FOODIE10" ? subtotal * 0.1 : 0;
  const total = subtotal - discount;

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (orders.length === 0) return;

    const id = "ORD" + Math.floor(100000 + Math.random() * 900000);
    setOrderId(id);

    const orderData = {
      id,
      address,
      paymentMethod,
      items: orders,
      total,
      status: "Preparing",
      placedAt: new Date().toISOString(),
    };

    // Save order to localStorage
    const existingOrders = JSON.parse(localStorage.getItem("orders")) || [];
    localStorage.setItem("orders", JSON.stringify([...existingOrders, orderData]));

    // Save address
    localStorage.setItem("customerAddress", address);

    // ✅ Save item ratings with cumulative logic
    const existingRatings = JSON.parse(localStorage.getItem("itemRatings")) || {};

    for (const [itemId, rating] of Object.entries(itemRatings)) {
      const id = itemId.toString();
      const prev = existingRatings[id] || { total: 0, count: 0 };
      const updated = {
        total: prev.total + rating,
        count: prev.count + 1,
      };
      existingRatings[id] = updated;
    }

    localStorage.setItem("itemRatings", JSON.stringify(existingRatings));
    setRatingSaved(true);
    setOrderPlaced(true);

    setTimeout(() => {
      clearOrders();
      navigate("/");
    }, 1000);
  };

  return (
    <div className="background-colored">
      <div className="checkout-container">
        <h2 className="checkout-title">Checkout</h2>

        {orderPlaced ? (
          <div className="success-msg">
            ✅ Order placed! Your order ID is <strong>{orderId}</strong>.
            <br />
            You can track your order on the{" "}
            <Link to="/order-tracking">Order Tracking</Link> page.
            <br />
            Redirecting to home...
            {ratingSaved && (
              <p style={{ marginTop: "10px", color: "green" }}>
                ✅ Thank you for rating your food!
              </p>
            )}
          </div>
        ) : (
          <div className="checkout-content">
            {/* LEFT: Order Summary */}
            <div className="cart-summary">
              <h3>Your Order</h3>
              {orders.length === 0 ? (
                <p>No items in your cart.</p>
              ) : (
                <ul>
                  {orders.map((item, idx) => (
                    <li key={idx}>
                      {item.quantity}x {item.name} - ${(
                        item.price * item.quantity
                      ).toFixed(2)}
                    </li>
                  ))}
                </ul>
              )}

              <div className="cart-totals">
                <p>Subtotal: ${subtotal.toFixed(2)}</p>
                {discount > 0 && (
                  <p className="discount">Promo Applied: -${discount.toFixed(2)}</p>
                )}
                <p className="total">Total: ${total.toFixed(2)}</p>
              </div>

              {/* ⭐ Ratings Per Item */}
              <div style={{ marginTop: "20px" }}>
                <h4>Rate Your Food</h4>
                {orders.map((item) => (
                  <div key={item.id} style={{ marginBottom: "10px" }}>
                    <p>{item.name}</p>
                    <div className="stars">
                      {[1, 2, 3, 4, 5].map((num) => (
                        <span
                          key={num}
                          style={{
                            fontSize: "20px",
                            cursor: "pointer",
                            color: num <= (itemRatings[item.id] || 0) ? "gold" : "gray",
                          }}
                          onClick={() =>
                            setItemRatings({ ...itemRatings, [item.id]: num })
                          }
                        >
                          ★
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT: Checkout Form */}
            <form className="checkout-form" onSubmit={handlePlaceOrder}>
              <label>Delivery Address</label>
              <input
                type="text"
                placeholder="123 Street Name, City"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
              />

              <label>Payment Method</label>
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
              >
                <option value="card">Credit/Debit Card</option>
                <option value="paypal">PayPal</option>
                <option value="cash">Cash on Delivery</option>
              </select>

              {paymentMethod === "card" && (
                <div className="card-payment-fields">
                  <label>Card Number</label>
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                  />
                  <label>Expiry Date</label>
                  <input
                    type="text"
                    placeholder="MM/YY"
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                  />
                  <label>CVC</label>
                  <input
                    type="text"
                    placeholder="123"
                    value={cardCVC}
                    onChange={(e) => setCardCVC(e.target.value)}
                  />
                </div>
              )}

              {paymentMethod === "paypal" && (
                <div className="card-payment-fields">
                  <label>PayPal Email</label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    value={paypalEmail}
                    onChange={(e) => setPaypalEmail(e.target.value)}
                  />
                </div>
              )}

              <label>Promo Code</label>
              <input
                type="text"
                placeholder="Enter code"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
              />

              <button
                type="submit"
                className="place-order-btn"
                disabled={orders.length === 0}
              >
                Place Order
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

export default Check;
