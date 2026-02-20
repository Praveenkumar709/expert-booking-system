// src/pages/Booking.js
import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api";

function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [userName, setUserName] = useState("");

  const handleBooking = async () => {
    try {
      await api.post("/bookings", { expertId: id, userName });
      alert("Booking Successful!");
      navigate("/my-bookings");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h1>Book Expert</h1>
      <input
        type="text"
        placeholder="Your Name"
        value={userName}
        onChange={(e) => setUserName(e.target.value)}
      />
      <button onClick={handleBooking}>Book Now</button>
    </div>
  );
}

export default Booking;