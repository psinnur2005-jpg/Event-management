import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import Events from "./pages/Events";
import Login from "./pages/Login";
import Booking from "./pages/Booking";

function App() {

  return (

    <BrowserRouter>

      <div className="min-h-screen bg-black text-white">

        {/* Navbar */}
        <nav className="flex justify-between items-center px-10 py-5 bg-gray-900 shadow-lg">

          <h1 className="text-3xl font-bold text-pink-500">
            EventX
          </h1>

          <div className="space-x-6 text-lg">

            <Link
              to="/"
              className="hover:text-pink-400 duration-300"
            >
              Home
            </Link>

            <Link
              to="/events"
              className="hover:text-pink-400 duration-300"
            >
              Events
            </Link>

            <Link to="/login">

              <button className="bg-pink-500 px-5 py-2 rounded-xl hover:bg-pink-700 duration-300">
                Login
              </button>

            </Link>

          </div>

        </nav>

        {/* Routes */}
        <Routes>

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/events"
            element={<Events />}
          />

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/booking"
            element={<Booking />}
          />

        </Routes>

      </div>

    </BrowserRouter>

  )
}

export default App