// backend/controllers/bookingController.js
const Booking = require("../models/Booking");
const Expert = require("../models/Expert");

// Create a booking
exports.createBooking = async (req, res) => {
  try {
    const { expertId, userName, date } = req.body;
    const booking = new Booking({ expertId, userName, date });
    await booking.save();
    res.status(201).json(booking);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get all bookings
exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().populate("expertId");
    const formatted = bookings.map((b) => ({
      _id: b._id,
      userName: b.userName,
      date: b.date,
      expertName: b.expertId.name,
    }));
    res.json(formatted);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};