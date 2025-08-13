import React, { createContext, useState, useEffect } from "react";

// Create the OrderContext
export const OrderContext = createContext();

// OrderProvider to wrap your app and provide order state & handlers
export const OrderProvider = ({ children }) => {
  // Initialize orders from localStorage or empty array
  const [orders, setOrders] = useState(() => {
    const savedOrders = localStorage.getItem("orders");
    return savedOrders ? JSON.parse(savedOrders) : [];
  });

  // Whenever orders change, sync to localStorage
  useEffect(() => {
    localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);

  // Add a new order to the list
  const addOrder = (order) => {
    setOrders((prevOrders) => [...prevOrders, order]);
  };

  // Clear all orders
  const clearOrders = () => {
    setOrders([]);
    localStorage.removeItem("orders");
  };
const removeOrder = (id) => {
  const updatedOrders = orders.filter(order => order.id !== id);
  setOrders(updatedOrders);
  localStorage.setItem("orders", JSON.stringify(updatedOrders));
};
  return (
    <OrderContext.Provider value={{ orders, addOrder, clearOrders, removeOrder}}>
      {children}
    </OrderContext.Provider>
  );
};
