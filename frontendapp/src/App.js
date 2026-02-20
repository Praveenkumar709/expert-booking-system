import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [experts, setExperts] = useState([]);
  const [userName, setUserName] = useState("");

  useEffect(() => {
    fetchExperts();
  }, []);

  const fetchExperts = async () => {
    const res = await axios.get("http://localhost:5000/experts");
    setExperts(res.data);
  };

  const bookExpert = async (expertId) => {
    if (!userName) {
      alert("Enter your name first");
      return;
    }

    await axios.post("http://localhost:5000/bookings", {
      expertId,
      userName,
      date: "2026-02-22",
      time: "10:00 AM",
    });

    alert("Booking Successful");
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Expert Booking System</h1>

      <input
        type="text"
        placeholder="Enter Your Name"
        value={userName}
        onChange={(e) => setUserName(e.target.value)}
      />

      <h2>Available Experts</h2>

      {experts.map((expert) => (
        <div
          key={expert._id}
          style={{
            border: "1px solid black",
            padding: "10px",
            margin: "10px 0",
          }}
        >
          <h3>{expert.name}</h3>
          <p>Category: {expert.category}</p>
          <p>Experience: {expert.experience} years</p>

          <button onClick={() => bookExpert(expert._id)}>
            Book Now
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;