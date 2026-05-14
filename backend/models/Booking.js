const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({

  name: String,
  email: String,
  tickets: Number

});

module.exports = mongoose.model("Booking", bookingSchema);