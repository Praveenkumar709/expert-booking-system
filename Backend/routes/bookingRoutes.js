// backend/routes/bookingRoutes.js
const express = require("express");
const router = express.Router();
const { createBooking, getAllBookings } = require("../controllers/bookingController");

// POST /bookings → create a new booking
router.post("/", createBooking);

// GET /bookings → get all bookings
router.get("/", getAllBookings);

module.exports = router;