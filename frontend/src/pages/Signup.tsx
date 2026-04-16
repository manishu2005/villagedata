import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

export default function Signup() {
 const [form, setForm] = useState({
  email: "",
  password: "",
  confirmPassword: "",
  bussinessName: "",
  phone: "",
  gstNumber: "",
});

const [error, setError] = useState("");

  const handleSignup = async () => {
    try {
       if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    

    if (!form.email || !form.password || !form.bussinessName) {
      alert("Please fill all required fields");
      return;
    }

    if (form.password.length < 8) {
      alert("Password must be at least 8 characters");
      return;
    }
      await axios.post(
        "http://localhost:5000/api/v1/auth/register",
        form
      );

      alert("Signup successful. Wait for admin approval.");
      window.location.href = "/signin";
    } catch (err: any) {
      alert(err.response?.data?.message || "Signup failed");
    }
  };

  const inputStyle =
  "w-full mt-1 p-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition";

  return (
    <div className="min-h-screen flex bg-gray-950 text-white">

      {/* LEFT SIDE */}
      <div className="hidden md:flex flex-1 items-center justify-center bg-gradient-to-br from-blue-600 to-purple-700">
        <div className="max-w-md text-center px-6">
          <h1 className="text-4xl font-bold mb-4">
            Build with Village API 🌍
          </h1>
          <p className="text-gray-200">
            Access powerful village-level data with secure APIs,
            analytics, and real-time insights.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE FORM */}
      <div className="flex flex-1 items-center justify-center p-6">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md bg-gray-900 p-8 rounded-2xl shadow-xl border border-gray-800 backdrop-blur-xl"
        >
          <h2 className="text-2xl font-semibold mb-6 text-center">
            Create Account ✨
          </h2>

          {/* Business Name */}
          <div className="mb-4">
            <label className="text-sm text-gray-400">
              Business Name
            </label>
           <input
  className={inputStyle}
  placeholder="Enter business name"
  onChange={(e) =>
    setForm({ ...form, bussinessName: e.target.value })
  }
/>
          </div>

          {/* Email */}
          <div className="mb-4">
            <label className="text-sm text-gray-400">
              Email
            </label>
           <input
  className={inputStyle}
  placeholder="Enter business email"
  onChange={(e) =>
    setForm({ ...form, email: e.target.value })
  }
/>
          </div>

          {/* Password */}
          <div className="mb-6">
            <label className="text-sm text-gray-400">
              Password
            </label>
           <input
  type="password"
  className={inputStyle}
  placeholder="Enter password"
  onChange={(e) =>
    setForm({ ...form, password: e.target.value })
  }
/>
          </div>

          <div className="mb-6">
            <label className="text-sm text-gray-400">
              Confirm Password
            </label>
           <input
  type="password"
  className={inputStyle}
  placeholder="Confirm password"
  onChange={(e) =>
    setForm({ ...form, confirmPassword: e.target.value })
  }
/>
          </div>

          {error && (
  <p className="text-red-400 text-sm text-center mb-2">
    {error}
  </p>
)}

             <div className="mb-6">
            <label className="text-sm text-gray-400">
              Phone Number
            </label>
         <input
  className={inputStyle}
  placeholder="Enter phone number"
  onChange={(e) =>
    setForm({ ...form, phone: e.target.value })
  }
/>
          </div>

            <div className="mb-6">
            <label className="text-sm text-gray-400">
              GST Number
            </label>
         <input
  className={inputStyle}
  placeholder="GST Number (optional)"
  onChange={(e) =>
    setForm({ ...form, gstNumber: e.target.value })
  }
/>
          </div>



          {/* BUTTON */}
          <button
            onClick={handleSignup}
            className="w-full py-3 rounded-lg bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 hover:scale-[1.02] active:scale-[0.98] transition font-semibold shadow-lg"
          >
            Sign Up
          </button>

          {/* FOOTER */}
          <p className="text-sm text-gray-400 text-center mt-4">
            Already have an account?{" "}
            <span
              onClick={() => (window.location.href = "/signin")}
              className="text-blue-400 cursor-pointer hover:underline"
            >
              Sign in
            </span>
          </p>
        </motion.div>

      </div>
    </div>
  );
}