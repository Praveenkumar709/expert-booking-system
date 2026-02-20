import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function ExpertDetail() {
  const { id } = useParams();
  const [expert, setExpert] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/experts/" + id)
      .then(res => res.json())
      .then(data => setExpert(data));
  }, [id]);

  const handleBooking = async () => {
    await fetch("http://localhost:5000/bookings", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ expertId: expert._id }),
    });

    alert("Session Booked Successfully!");
  };

  if (!expert) return <div>Loading...</div>;

  return (
    <div>
      <h2>{expert.name}</h2>
      <p>Category: {expert.category}</p>
      <p>Experience: {expert.experience} years</p>

      <button onClick={handleBooking}>Book Now</button>
    </div>
  );
}

export default ExpertDetail;