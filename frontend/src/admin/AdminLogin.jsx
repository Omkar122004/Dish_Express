import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const loginAdmin = async () => {
    try {
      const response = await axios.post("http://127.0.0.1:8000/admin/login", {
        email,
        password,
      });

      alert(response.data.message);

      localStorage.setItem("admin", JSON.stringify(response.data));

      navigate("/admin/dashboard");
    } catch (error) {
      alert(error.response?.data?.detail || "Invalid Email or Password");

      console.error(error);
    }
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: "url('/food-bg.jpg')",
      }}
    >
      <div className="min-h-screen bg-black/55 flex items-center justify-center px-4">
        <div
          className="
            w-full
            max-w-md
            p-10
            rounded-3xl
            bg-white/15
            backdrop-blur-xl
            shadow-2xl
            text-white
          "
        >
          <h1 className="text-4xl font-bold text-center mb-3">
            🍔 Dish Express
          </h1>

          <p className="text-center text-lg mb-8">Admin Panel Login</p>

          <input
            type="email"
            placeholder="Enter Admin Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="
              w-full
              px-4
              py-4
              mb-5
              rounded-xl
              bg-white
              text-black
              border
              border-gray-300
              placeholder-gray-500
              focus:outline-none
              focus:ring-2
              focus:ring-orange-500
            "
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="
              w-full
              px-4
              py-4
              mb-6
              rounded-xl
              bg-white
              text-black
              border
              border-gray-300
              placeholder-gray-500
              focus:outline-none
              focus:ring-2
              focus:ring-orange-500
            "
          />

          <button
            onClick={loginAdmin}
            className="
              w-full
              bg-orange-500
              hover:bg-orange-600
              text-white
              py-4
              rounded-xl
              font-semibold
              text-lg
              shadow-lg
              transition
              duration-300
            "
          >
            Login
          </button>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;
