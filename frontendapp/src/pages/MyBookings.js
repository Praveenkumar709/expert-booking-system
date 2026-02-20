// frontend/src/pages/MyBookings.js
import React, { useEffect, useState } from "react";
import api from "../api";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await api.get("/bookings");
        setBookings(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchBookings();
  }, []);

  return (
    <div>
      <h1>My Bookings</h1>
      <ul>
        {bookings.map((b) => (
          <li key={b._id}>
            {b.userName} booked {b.expertName} on {new Date(b.date).toLocaleString()}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MyBookings;