const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema({

  title: String,

  venue: String,

  date: String,

  postponedDate: {
    type: String,
    default: "Not Postponed"
  },

  status: {
    type: String,
    default: "Active"
  },

  price: Number

});

module.exports = mongoose.model("Event", eventSchema);