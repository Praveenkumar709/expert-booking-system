const Expert = require('../models/Expert');

// Get all experts
const getExperts = async (req, res) => {
  try {
    const experts = await Expert.find();
    res.json(experts);
  } catch (err) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// Get single expert
const getExpertById = async (req, res) => {
  try {
    const expert = await Expert.findById(req.params.id);
    if (!expert) return res.status(404).json({ message: 'Expert not found' });
    res.json(expert);
  } catch (err) {
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = { getExperts, getExpertById };