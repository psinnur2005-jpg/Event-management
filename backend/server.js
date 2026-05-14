const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const eventRoutes = require("./routes/eventRoutes");
const bookingRoutes = require("./routes/bookingRoutes");

const app = express();

app.use(cors());
app.use(express.json());

/* Routes */
app.use("/api/events", eventRoutes);
app.use("/api/bookings", bookingRoutes);

/* MongoDB Connection */
mongoose.connect(process.env.MONGO_URI)

.then(() => {
  console.log("MongoDB Connected");
})

.catch((err) => {
  console.log(err);
});

/* Default Route */
app.get("/", (req, res) => {
  res.send("Backend Running");
});

/* Server */
app.listen(5000, () => {
  console.log("Server running on port 5000");
});