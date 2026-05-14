import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";

function Events() {

  const [events, setEvents] = useState([]);

  // Fetch Events
  const fetchEvents = () => {

    axios.get("http://localhost:5000/api/events")

      .then((res) => {
        setEvents(res.data);
      })

      .catch((err) => {
        console.log(err);
      });

  };

  useEffect(() => {
    fetchEvents();
  }, []);

  // Event Images
  const images = [

    "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f",

    "https://images.unsplash.com/photo-1511578314322-379afb476865",

    "https://images.unsplash.com/photo-1523580494863-6f3031224c94"

  ];

  // POSTPONE EVENT
  const handlePostpone = async (id) => {

    await axios.put(
      `http://localhost:5000/api/events/postpone/${id}`
    );

    Swal.fire({
      title: "Event Postponed!",
      text: "Date updated in MongoDB.",
      icon: "info",
      confirmButtonColor: "#eab308"
    });

    fetchEvents();

  };

  // CANCEL EVENT
  const handleCancel = async (id) => {

    await axios.put(
      `http://localhost:5000/api/events/cancel/${id}`
    );

    Swal.fire({
      title: "Event Cancelled!",
      text: "Status updated in MongoDB.",
      icon: "error",
      confirmButtonColor: "#ef4444"
    });

    fetchEvents();

  };

  return (

    <div className="bg-black min-h-screen text-white p-10">

      <h1 className="text-5xl font-bold text-center text-pink-500 mb-14">
        Upcoming Events
      </h1>

      <div className="grid md:grid-cols-3 gap-8">

        {events.map((event, index) => (

          <div
            key={event._id}
            className="bg-gray-900 p-5 rounded-3xl shadow-lg hover:scale-105 duration-300"
          >

            {/* Image */}
            <img
              src={images[index]}
              className="h-60 w-full object-cover rounded-2xl"
            />

            {/* Details */}
            <h1 className="text-2xl font-bold mt-4">
              {event.title}
            </h1>

            <p className="text-gray-400 mt-2">
              Venue: {event.venue}
            </p>

            <p className="text-gray-400 mt-2">
              Original Date: {event.date}
            </p>

            <p className="text-yellow-400 mt-2">
              Postponed Date: {event.postponedDate}
            </p>

            <p className="text-red-400 mt-2 font-semibold">
              Status: {event.status}
            </p>

            <p className="text-pink-500 font-bold mt-2 text-lg">
              ₹ {event.price}
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-3 mt-5">

              <Link to="/booking">

                <button className="bg-pink-500 px-5 py-2 rounded-xl hover:bg-pink-700">
                  Book Now
                </button>

              </Link>

              <button
                onClick={() => handlePostpone(event._id)}
                className="bg-yellow-500 text-black px-4 py-2 rounded-xl hover:bg-yellow-400"
              >
                Postpone
              </button>

              <button
                onClick={() => handleCancel(event._id)}
                className="bg-red-500 text-white px-4 py-2 rounded-xl hover:bg-red-700"
              >
                Cancel Event
              </button>

            </div>

          </div>

        ))}

      </div>

    </div>

  )
}

export default Events;