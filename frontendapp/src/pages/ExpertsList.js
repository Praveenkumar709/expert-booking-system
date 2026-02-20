import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function ExpertList() {
  const [experts, setExperts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/experts")
      .then(res => res.json())
      .then(data => setExperts(data));
  }, []);

  return (
    <div>
      <h2>Experts List</h2>

      {experts.map((expert) => (
        <div key={expert._id}>
          <Link to={`/experts/${expert._id}`}>
            {expert.name}
          </Link>
        </div>
      ))}
    </div>
  );
}

export default ExpertList;