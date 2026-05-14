function BookedEvents() {

  const bookings = [

    {
      event: "Music Concert",
      tickets: 2
    },

    {
      event: "Tech Conference",
      tickets: 1
    }

  ];

  return (

    <div className="p-10 text-white bg-black min-h-screen">

      <h1 className="text-4xl font-bold text-pink-500">
        Booked Events
      </h1>

      {bookings.map((book, index) => (

        <div
          key={index}
          className="bg-gray-900 p-5 rounded-2xl mt-6"
        >

          <h1 className="text-2xl font-bold">
            {book.event}
          </h1>

          <p className="text-gray-400">
            Tickets: {book.tickets}
          </p>

        </div>

      ))}

    </div>

  )
}

export default BookedEvents