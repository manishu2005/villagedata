import { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import ParticlesBg from "./ParticlesBg";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({
    email: "",
    password: "",
    bussinessName: "",
  });

  const handleSubmit = async () => {
    const url = isLogin
      ? "/api/v1/auth/login"
      : "/api/v1/auth/register";

    const res = await axios.post(`http://localhost:5000${url}`, form);

    localStorage.setItem("token", res.data.token);
    localStorage.setItem("role", res.data.user.role);
    const role = res.data.user.role;

if (role === "ADMIN") {
  window.location.href = "/admin/dashboard";
} else {
  window.location.href = "/user/dashboard";
}
 
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-black relative overflow-hidden">
<div className="relative h-screen flex items-center justify-center">
  <ParticlesBg />
    
      <div className="absolute w-72 h-72 bg-purple-500 rounded-full blur-3xl opacity-30 animate-pulse top-10 left-10"></div>
      <div className="absolute w-72 h-72 bg-indigo-500 rounded-full blur-3xl opacity-30 animate-pulse bottom-10 right-10"></div>

      
      <motion.div
        className="bg-white/10 backdrop-blur-xl p-8 rounded-3xl shadow-2xl w-96 border border-white/20"
        whileHover={{ rotateX: 10, rotateY: -10, scale: 1.05 }}
        transition={{ type: "spring", stiffness: 200 }}
      >

        {/* Title */}
        <h2 className="text-3xl font-bold text-white text-center mb-6">
          {isLogin ? "Welcome Back 🚀" : "Create Account ✨"}
        </h2>

        {/* Inputs */}
        <div className="space-y-4">

          {!isLogin && (
            <input
              placeholder="Business Name"
              className="w-full p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              onChange={(e) =>
                setForm({ ...form, bussinessName: e.target.value })
              }
            />
          )}

          <input
            placeholder="Email"
            className="w-full p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />

        </div>

        {/* Button */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={handleSubmit}
          className="w-full mt-6 p-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold shadow-lg"
        >
          {isLogin ? "Login" : "Sign Up"}
        </motion.button>

        {/* Toggle */}
        <p
          className="text-center text-gray-300 mt-5 cursor-pointer hover:text-white"
          onClick={() => setIsLogin(!isLogin)}
        >
          {isLogin
            ? "Create a new account"
            : "Already have an account?"}
        </p>

      </motion.div>
</div>
   
    </div>
  );
}