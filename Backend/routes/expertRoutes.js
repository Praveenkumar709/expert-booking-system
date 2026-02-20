const express = require("express");
const router = express.Router();
const { getExperts, getExpertById } = require("../controllers/expertController");

router.get("/", getExperts);          // GET all experts
router.get("/:id", getExpertById);    // GET single expert by ID

module.exports = router;