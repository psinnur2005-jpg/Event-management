const express = require("express");
const router = express.Router();

const Event = require("../models/Event");


// CREATE SAMPLE EVENTS
router.get("/seed", async (req, res) => {

  try {

    await Event.deleteMany();

    const sampleEvents = [

      {
        title: "Music Concert",
        venue: "Bangalore",
        date: "20 June 2026",
        price: 999
      },

      {
        title: "Tech Conference",
        venue: "Pune",
        date: "15 July 2026",
        price: 499
      },

      {
        title: "College Fest",
        venue: "Mumbai",
        date: "10 August 2026",
        price: 299
      }

    ];

    await Event.insertMany(sampleEvents);

    res.json({
      message: "Sample events added"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});


// READ EVENTS
router.get("/", async (req, res) => {

  const events = await Event.find();

  res.json(events);

});


// UPDATE EVENT
router.put("/postpone/:id", async (req, res) => {

  try {

    await Event.findByIdAndUpdate(req.params.id, {

      postponedDate: "30 December 2026"

    });

    res.json({
      message: "Event postponed successfully"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});


// CANCEL EVENT
router.put("/cancel/:id", async (req, res) => {

  try {

    await Event.findByIdAndUpdate(req.params.id, {

      status: "Cancelled"

    });

    res.json({
      message: "Event cancelled successfully"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

module.exports = router;