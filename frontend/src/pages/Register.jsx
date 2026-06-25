import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");

  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);

  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const sendOTP = async () => {
    if (!name || !email || !mobile || !password) {
      alert("Please fill all fields");
      return;
    }

    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;

    if (!passwordRegex.test(password)) {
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

    try {
      const res = await axios.post("http://127.0.0.1:8000/user/send-otp", {
        email,
      });

      alert(res.data.message);
      setOtpSent(true);
    } catch (error) {
      alert(error.response?.data?.detail || "Failed to send OTP");
    }
  };

  const verifyOTP = async () => {
    if (!otp) {
      alert("Please enter OTP");
      return;
    }

    try {
      const res = await axios.post("http://127.0.0.1:8000/user/verify-otp", {
        email,
        otp,
      });

      alert(res.data.message);
      setOtpVerified(true);
    } catch (error) {
      alert(error.response?.data?.detail || "Invalid OTP");
    }
  };

  const registerUser = async () => {
    if (!otpVerified) {
      alert("Please verify OTP first");
      return;
    }

    try {
      await axios.post("http://127.0.0.1:8000/user/", {
        name,
        email,
        mobile,
        password,
      });

      alert("Registration Successful");
      navigate("/");
    } catch (error) {
      alert(error.response?.data?.detail || "Registration Failed");
    }
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: "url('/food-bg.jpg')",
      }}
    >
      <div className="min-h-screen bg-black/55 flex items-center justify-center px-4 py-10">
        <div
          className="
            w-full
            max-w-md
            p-8
            rounded-3xl
            bg-white/15
            backdrop-blur-xl
            shadow-2xl
            text-white
          "
        >
          <h1 className="text-4xl font-bold text-center mb-3">
            🍔 Create Account
          </h1>

          <p className="text-center text-lg mb-6">Join Dish Express Today</p>

          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 mb-4 rounded-xl bg-white text-black border border-gray-300"
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 mb-4 rounded-xl bg-white text-black border border-gray-300"
          />

          <input
            type="tel"
            placeholder="Mobile Number"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            className="w-full px-4 py-3 mb-4 rounded-xl bg-white text-black border border-gray-300"
          />

          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 mb-3 rounded-xl bg-white text-black border border-gray-300"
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
              className="w-4 h-4"
            />

            <label>Show Password</label>
          </div>

          {!otpSent ? (
            <button
              onClick={sendOTP}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-semibold"
            >
              Send OTP
            </button>
          ) : (
            <>
              <input
                type="text"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="w-full px-4 py-3 mb-4 rounded-xl bg-white text-black border border-gray-300"
              />

              {!otpVerified ? (
                <button
                  onClick={verifyOTP}
                  className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-semibold"
                >
                  Verify OTP
                </button>
              ) : (
                <>
                  <p className="text-green-400 text-center font-bold mb-4">
                    OTP Verified Successfully ✅
                  </p>

                  <button
                    onClick={registerUser}
                    className="w-full bg-green-500 hover:bg-green-600 text-white py-3 rounded-xl font-semibold"
                  >
                    Create Account
                  </button>
                </>
              )}
            </>
          )}

          <div className="mt-6 text-center">
            <Link to="/" className="text-white hover:underline">
              Already have an account? Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Register;
