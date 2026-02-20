const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// ✅ CONNECT DATABASE
mongoose.connect("mongodb://127.0.0.1:27017/booking");

mongoose.connection.once("open", async () => {
  console.log("MongoDB connected");

  // Auto add expert if database empty
  const count = await Expert.countDocuments();
  if (count === 0) {
    await Expert.create([
      { name: "John", category: "Web Development", experience: 5 },
      { name: "Rahul", category: "Fitness", experience: 3 },
      { name: "Anita", category: "Career Guidance", experience: 7 }
    ]);
    console.log("Sample experts added");
  }
});

// ✅ SCHEMAS
const expertSchema = new mongoose.Schema({
  name: String,
  category: String,
  experience: Number,
});

const bookingSchema = new mongoose.Schema({
  expertId: String,
  userName: String,
  date: Date,
});

const Expert = mongoose.model("Expert", expertSchema);
const Booking = mongoose.model("Booking", bookingSchema);

// ================= ROUTES =================

// Get all experts
app.get("/experts", async (req, res) => {
  const experts = await Expert.find();
  res.json(experts);
});

// Create booking
app.post("/bookings", async (req, res) => {
  const booking = await Booking.create({
    expertId: req.body.expertId,
    userName: req.body.userName || "Guest",
    date: new Date(),
  });

  res.json({ message: "Booking saved", booking });
});

// Get all bookings
app.get("/bookings", async (req, res) => {
  const bookings = await Booking.find();
  res.json(bookings);
});

// Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});