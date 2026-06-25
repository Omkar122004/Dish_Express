import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);

  const navigate = useNavigate();

  const sendOTP = async () => {
    if (!email) {
      alert("Please enter email");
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

      navigate("/reset-password", {
        state: { email },
      });
    } catch (error) {
      alert(error.response?.data?.detail || "Invalid OTP");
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
            p-8
            rounded-3xl
            bg-white/15
            backdrop-blur-xl
            shadow-2xl
            text-white
          "
        >
          <h1 className="text-4xl font-bold text-center mb-3">
            Forgot Password
          </h1>

          <p className="text-center mb-6 text-gray-200">
            Enter your registered email address to reset your password.
          </p>

          <input
            type="email"
            placeholder="Enter Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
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

          {!otpSent ? (
            <button
              onClick={sendOTP}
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
              Send OTP
            </button>
          ) : (
            <>
              <input
                type="text"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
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

              <button
                onClick={verifyOTP}
                className="
                  w-full
                  bg-green-500
                  hover:bg-green-600
                  text-white
                  py-3
                  rounded-xl
                  font-semibold
                  transition
                "
              >
                Verify OTP
              </button>

              <p className="text-green-400 text-center mt-4 font-semibold">
                OTP Sent Successfully ✅
              </p>
            </>
          )}

          <div className="mt-6 text-center">
            <Link
              to="/"
              className="text-white hover:text-orange-300 transition"
            >
              Back to Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
