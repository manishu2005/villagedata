import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";

export default function Signin() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);

  const handleLogin = async () => {
    try {
      setLoading(true);

      const res = await axios.post(
        "http://localhost:5000/api/v1/auth/login",
        form
      );

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.user.role);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      // redirect
      if (res.data.user.role === "ADMIN") {
        window.location.href = "/admin/dashboard";
      } else {
        window.location.href = "/user/dashboard";
      }

    } catch (err: any) {
      alert(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-950 text-white">

      {/* LEFT SIDE */}
      <div className="hidden md:flex flex-1 items-center justify-center bg-gradient-to-br from-blue-600 to-purple-700">
        <div className="max-w-md text-center px-6">
          <h1 className="text-4xl font-bold mb-4">
            Welcome Back 🚀
          </h1>
          <p className="text-gray-200">
            Access your dashboard, manage API keys, and monitor usage.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex flex-1 items-center justify-center p-6">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md bg-gray-900 p-8 rounded-2xl shadow-xl border border-gray-800"
        >
          <h2 className="text-2xl font-semibold mb-6 text-center">
            Login
          </h2>

          {/* Email */}
          <div className="mb-4">
            <label className="text-sm text-gray-400">Email</label>
            <input
              className="w-full mt-1 p-3 rounded bg-gray-800 border border-gray-700 focus:ring-2 focus:ring-blue-500 outline-none"
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
            />
          </div>

          {/* Password */}
          <div className="mb-6 relative">
            <label className="text-sm text-gray-400">Password</label>
            <input
              type={show ? "text" : "password"}
              className="w-full mt-1 p-3 rounded bg-gray-800 border border-gray-700 focus:ring-2 focus:ring-blue-500 outline-none"
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
            />

            {/* 👁 toggle */}
            <span
              onClick={() => setShow(!show)}
              className="absolute right-3 top-9 text-sm cursor-pointer text-gray-400"
            >
              {show ? "Hide" : "Show"}
            </span>
          </div>

          {/* Button */}
          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full py-3 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 hover:opacity-90 transition font-medium"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          {/* Footer */}
          <p className="text-sm text-gray-400 text-center mt-4">
            Don’t have an account?{" "}
            <span
              onClick={() => (window.location.href = "/signup")}
              className="text-blue-400 cursor-pointer hover:underline"
            >
              Sign up
            </span>
          </p>

        </motion.div>

      </div>
    </div>
  );
}