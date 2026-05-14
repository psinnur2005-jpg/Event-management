import Swal from "sweetalert2";

function Login() {

  const handleLogin = () => {

    Swal.fire({
      title: "Login Successful!",
      text: "Welcome to EventX",
      icon: "success",
      confirmButtonColor: "#ec4899"
    });

  };

  return (

    <div className="flex justify-center items-center h-screen bg-black text-white">

      <div className="bg-gray-900 p-10 rounded-3xl w-[400px] shadow-lg">

        <h1 className="text-3xl font-bold text-center text-pink-500">
          Login
        </h1>

        <input
          type="email"
          placeholder="Enter Email"
          className="w-full mt-6 p-3 rounded-xl bg-black border border-gray-700 outline-none"
        />

        <input
          type="password"
          placeholder="Enter Password"
          className="w-full mt-4 p-3 rounded-xl bg-black border border-gray-700 outline-none"
        />

        <button
          onClick={handleLogin}
          className="w-full mt-6 bg-pink-500 py-3 rounded-xl hover:bg-pink-700 duration-300"
        >
          Login
        </button>

      </div>

    </div>

  )
}

export default Login