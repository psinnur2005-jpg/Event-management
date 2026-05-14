const express = require("express");

const router = express.Router();

const Booking = require("../models/Booking");

// CREATE booking
router.post("/", async (req, res) => {

  try {

    const newBooking = new Booking(req.body);

    await newBooking.save();

    res.status(201).json(newBooking);

  } catch (error) {

    res.status(500).json({ message: error.message });

  }

});

// READ bookings
router.get("/", async (req, res) => {

  const bookings = await Booking.find();

  res.json(bookings);

});

module.exports = router;
