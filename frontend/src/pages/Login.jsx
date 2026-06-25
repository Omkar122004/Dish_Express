import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const loginUser = async () => {
    try {
      await axios.post("http://127.0.0.1:8000/user/login", {
        email,
        password,
      });

      alert("Login Successful");
      navigate("/home");
    } catch (error) {
      alert("Invalid Email or Password");
      console.error(error);
    }
  };

  return (
    <>
      {/* Hero Section */}
      <div
        className="h-screen bg-cover bg-center"
        style={{
          backgroundImage: "url('/food-bg.jpg')",
        }}
      >
        <div className="w-full h-full bg-black/55 flex justify-center items-center">
          <div className="w-[420px] max-w-[90%] p-10 rounded-3xl bg-white/15 backdrop-blur-xl text-white shadow-2xl">
            <h1 className="text-center text-4xl font-bold mb-3">
              🍔 Dish Express
            </h1>

            <p className="text-center text-lg mb-6">Login to continue</p>

            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="
                w-full
                p-4
                mb-4
                rounded-xl
                bg-white
                text-black
                outline-none
              "
            />

            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="
                w-full
                p-4
                mb-4
                rounded-xl
                bg-white
                text-black
                outline-none
              "
            />

            <button
              onClick={loginUser}
              className="
                w-full
                p-4
                rounded-xl
                bg-orange-500
                hover:bg-orange-600
                text-white
                font-semibold
                transition
              "
            >
              Login
            </button>

            <div className="mt-5 flex justify-between">
              <Link
                to="/register"
                className="text-white text-sm hover:underline"
              >
                Create Account
              </Link>

              <Link
                to="/forgot-password"
                className="text-white text-sm hover:underline"
              >
                Forgot Password?
              </Link>
            </div>
          </div>
        </div>
      </div>
      {/* Popular Categories */}
      <section className="py-20 px-[10%] bg-white">
        <h2 className="text-center text-4xl font-bold mb-10 text-gray-800">
          Popular Categories
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:-translate-y-2 transition">
            <img
              src="/burger.png"
              alt="Burger"
              className="w-full h-56 object-cover"
            />
            <h3 className="p-4 text-center text-xl font-semibold text-gray-700">
              Burger
            </h3>
          </div>

          <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:-translate-y-2 transition">
            <img
              src="/pizza.png"
              alt="Pizza"
              className="w-full h-56 object-cover"
            />
            <h3 className="p-4 text-center text-xl font-semibold text-gray-700">
              Pizza
            </h3>
          </div>

          <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:-translate-y-2 transition">
            <img
              src="/biryani.png"
              alt="Biryani"
              className="w-full h-56 object-cover"
            />
            <h3 className="p-4 text-center text-xl font-semibold text-gray-700">
              Biryani
            </h3>
          </div>

          <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:-translate-y-2 transition">
            <img
              src="/cake.png"
              alt="Desserts"
              className="w-full h-56 object-cover"
            />
            <h3 className="p-4 text-center text-xl font-semibold text-gray-700">
              Desserts
            </h3>
          </div>
        </div>
      </section>
      {/* Why Choose Dish Express */}
      <section className="py-20 px-[10%] bg-orange-50">
        <h2 className="text-center text-4xl font-bold mb-12 text-gray-800">
          Why Choose Dish Express?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-8 rounded-3xl shadow-md hover:shadow-xl transition">
            <h3 className="text-2xl font-bold text-orange-500 mb-4">
              🚀 Fast Delivery
            </h3>

            <p className="text-gray-600">
              Get food delivered quickly to your doorstep.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-md hover:shadow-xl transition">
            <h3 className="text-2xl font-bold text-orange-500 mb-4">
              💰 Best Offers
            </h3>

            <p className="text-gray-600">
              Enjoy discounts and exclusive deals daily.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-md hover:shadow-xl transition">
            <h3 className="text-2xl font-bold text-orange-500 mb-4">
              🍽️ Top Restaurants
            </h3>

            <p className="text-gray-600">
              Order from your favorite restaurants.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-md hover:shadow-xl transition">
            <h3 className="text-2xl font-bold text-orange-500 mb-4">
              ⭐ Quality Food
            </h3>

            <p className="text-gray-600">Fresh and hygienic food every time.</p>
          </div>
        </div>
      </section>

      {/* Download App */}
      <section className="py-20 px-[10%] bg-gray-50">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="max-w-xl">
            <h2 className="text-5xl font-bold text-gray-800 mb-4">
              Download the Dish Express App
            </h2>

            <p className="text-lg text-gray-600 mb-8">
              Order food faster and get exclusive app-only offers.
            </p>

            <div className="flex flex-wrap gap-4">
              <img
                src="/playstore.png"
                alt="Google Play"
                className="
            w-44
            rounded-2xl
            cursor-pointer
            transition-all
            duration-300
            hover:-translate-y-2
            hover:scale-105
            hover:shadow-2xl
          "
              />

              <img
                src="/appstore.png"
                alt="App Store"
                className="
            w-44
            rounded-2xl
            cursor-pointer
            transition-all
            duration-300
            hover:-translate-y-2
            hover:scale-105
            hover:shadow-2xl
          "
              />
            </div>
          </div>

          <div>
            <img src="/qr.png" alt="QR Code" className="w-56" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16 px-[10%]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <h3 className="text-orange-500 text-2xl font-bold mb-4">
              Dish Express
            </h3>

            <p className="mb-2">Fast Food Delivery</p>
            <p className="mb-2">Best Restaurants</p>
            <p className="mb-2">24x7 Service</p>
          </div>

          <div>
            <h3 className="text-orange-500 text-2xl font-bold mb-4">Company</h3>

            <p className="mb-2 hover:text-orange-400 cursor-pointer">
              About Us
            </p>

            <p className="mb-2 hover:text-orange-400 cursor-pointer">Careers</p>

            <p className="mb-2 hover:text-orange-400 cursor-pointer">Contact</p>
          </div>

          <div>
            <h3 className="text-orange-500 text-2xl font-bold mb-4">Support</h3>

            <p className="mb-2 hover:text-orange-400 cursor-pointer">
              Help Center
            </p>

            <p className="mb-2 hover:text-orange-400 cursor-pointer">
              Privacy Policy
            </p>

            <p className="mb-2 hover:text-orange-400 cursor-pointer">
              Terms & Conditions
            </p>
          </div>

          <div>
            <h3 className="text-orange-500 text-2xl font-bold mb-4">
              Follow Us
            </h3>

            <p className="mb-2 hover:text-orange-400 cursor-pointer">
              Instagram
            </p>

            <p className="mb-2 hover:text-orange-400 cursor-pointer">
              Facebook
            </p>

            <p className="mb-2 hover:text-orange-400 cursor-pointer">
              LinkedIn
            </p>
          </div>
        </div>

        <hr className="my-8 border-gray-700" />

        <p className="text-center text-gray-400">
          © 2026 Dish Express. All Rights Reserved.
        </p>
      </footer>
    </>
  );
}

export default Login;
