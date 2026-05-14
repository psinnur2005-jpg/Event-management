import { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

function Booking() {

  const [booking, setBooking] = useState({

    name: "",
    email: "",
    tickets: ""

  });

  // Handle Input Change
  const handleChange = (e) => {

    setBooking({

      ...booking,
      [e.target.name]: e.target.value

    });

  };

  // Save Booking
  const handleBooking = async () => {

    try {

      await axios.post(
        "http://localhost:5000/api/bookings",
        booking
      );

      Swal.fire({
        title: "Booking Successful!",
        text: "Ticket booked successfully.",
        icon: "success",
        confirmButtonColor: "#ec4899"
      });

      // Clear Form
      setBooking({
        name: "",
        email: "",
        tickets: ""
      });

    } catch (error) {

      console.log(error);

      Swal.fire({
        title: "Error!",
        text: "Booking failed.",
        icon: "error"
      });

    }

  };

  return (

    <div className="flex justify-center items-center h-screen bg-black text-white">

      <div className="bg-gray-900 p-10 rounded-3xl w-[400px]">

        <h1 className="text-3xl font-bold text-pink-500 text-center">
          Book Ticket
        </h1>

        {/* Name */}
        <input
          type="text"
          name="name"
          value={booking.name}
          onChange={handleChange}
          placeholder="Your Name"
          className="w-full mt-6 p-3 rounded-xl bg-black border border-gray-700"
        />

        {/* Email */}
        <input
          type="email"
          name="email"
          value={booking.email}
          onChange={handleChange}
          placeholder="Email"
          className="w-full mt-4 p-3 rounded-xl bg-black border border-gray-700"
        />

        {/* Tickets */}
        <input
          type="number"
          name="tickets"
          value={booking.tickets}
          onChange={handleChange}
          placeholder="Number of Tickets"
          className="w-full mt-4 p-3 rounded-xl bg-black border border-gray-700"
        />

        {/* Confirm Button */}
        <button
          onClick={handleBooking}
          className="w-full mt-6 bg-pink-500 py-3 rounded-xl hover:bg-pink-700"
        >
          Confirm Booking
        </button>

      </div>

    </div>

  )
}

export default Booking