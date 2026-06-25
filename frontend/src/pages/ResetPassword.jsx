import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

function ResetPassword() {
  const navigate = useNavigate();
  const location = useLocation();

  const [email] = useState(location.state?.email || "");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleResetPassword = async () => {
    if (!newPassword || !confirmPassword) {
      alert("Please fill all fields");
      return;
    }

    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;

    if (!passwordRegex.test(newPassword)) {
      alert(
        "Password must contain:\n\n" +
          "• Minimum 8 characters\n" +
          "• One uppercase letter\n" +
          "• One lowercase letter\n" +
          "• One number\n" +
          "• One special character",
      );
      return;
    }

    if (newPassword !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const response = await axios.put(
        "http://127.0.0.1:8000/user/reset-password",
        {
          email,
          new_password: newPassword,
        },
      );

      alert(response.data.message);
      navigate("/");
    } catch (error) {
      alert(error.response?.data?.detail || "Failed to reset password");
      console.log(error);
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
        <div className="w-full max-w-md p-8 rounded-3xl bg-white/15 backdrop-blur-xl shadow-2xl text-white">
          <h1 className="text-4xl font-bold text-center mb-3">
            Reset Password
          </h1>

          <p className="text-center mb-6 text-gray-200">
            Create a new password for your account
          </p>

          <input
            type="email"
            value={email}
            disabled
            className="
              w-full
              px-4
              py-3
              mb-4
              rounded-xl
              bg-gray-200
              text-gray-700
              border
              border-gray-300
              cursor-not-allowed
            "
          />

          <input
            type={showPassword ? "text" : "password"}
            placeholder="New Password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="
              w-full
              px-4
              py-3
              mb-4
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
            type={showPassword ? "text" : "password"}
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="
              w-full
              px-4
              py-3
              mb-4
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

          <p className="text-xs text-left mb-4 leading-6">
            Password must contain:
            <br />
            ✓ Minimum 8 characters
            <br />
            ✓ One uppercase letter (A-Z)
            <br />
            ✓ One lowercase letter (a-z)
            <br />
            ✓ One number (0-9)
            <br />✓ One special character (!@#$%^&*)
          </p>

          <div className="flex items-center gap-3 mb-5">
            <input
              type="checkbox"
              checked={showPassword}
              onChange={() => setShowPassword(!showPassword)}
              className="w-4 h-4 cursor-pointer"
            />

            <label className="cursor-pointer">Show Password</label>
          </div>

          <button
            onClick={handleResetPassword}
            className="
              w-full
              bg-orange-500
              hover:bg-orange-600
              text-white
              py-3
              rounded-xl
              font-semibold
              transition
            "
          >
            Update Password
          </button>
        </div>
      </div>
    </div>
  );
}

export default ResetPassword;
