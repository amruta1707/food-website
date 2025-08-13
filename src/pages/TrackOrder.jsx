import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function TrackOrder() {
  const [destination, setDestination] = useState("");
  const steps = ["Preparing", "Cooking", "On the Way", "Delivered"];
  
  // Start with "Cooking"
  const [status, setStatus] = useState("Cooking");
  
  const navigate = useNavigate();

  useEffect(() => {
    const savedAddress = localStorage.getItem("customerAddress");
    if (savedAddress) {
      setDestination(savedAddress);
    }

    // Start at index 1 because status is already "Cooking"
    let i = 1;

    const interval = setInterval(() => {
      if (i < steps.length - 1) {
        i++;
        setStatus(steps[i]);
      } else {
        clearInterval(interval);

        setTimeout(() => {
          navigate("/");
        }, 10000);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [navigate, steps]);

  const getMapUrl = () => {
    const origin = encodeURIComponent("Vishrambag, Sangli");
    const dest = encodeURIComponent(destination);
    const apiKey = "YOUR_GOOGLE_MAPS_API_KEY"; // Replace with your API key
    return `https://www.google.com/maps/embed/v1/directions?key=${apiKey}&origin=${origin}&destination=${dest}&mode=driving`;
  };

  return (
    <div style={{ padding: "30px" }}>
      <h2>🚚 Tracking Your Order</h2>
      <p><strong>From:</strong> Vishrambag, Sangli</p>
      <p><strong>To:</strong> {destination || "No address provided"}</p>
      <h3>Status: {status}</h3>

      {destination && (
        <iframe
          title="Delivery Route"
          width="100%"
          height="400"
          style={{ border: 0, marginTop: "20px" }}
          src={getMapUrl()}
          allowFullScreen
        />
      )}
    </div>
  );
}

export default TrackOrder;
