import { useState } from "react";
import API from "../api";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handle = async (e) => {
    e.preventDefault();
    try {
      await API.post("/auth/signup", { name, email, password });
      alert("Signup successful — login now");
      navigate("/");
    } catch (err) {
      alert(err?.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-100 dark:from-[#0b1220] dark:via-[#0f172a] dark:to-[#1e293b]">
      <form
        onSubmit={handle}
        className="w-full max-w-md rounded-2xl p-8 shadow-lg backdrop-blur-sm bg-white/70 dark:bg-[#111827]/70 border border-gray-200 dark:border-gray-700"
      >
        <h2 className="text-2xl font-semibold mb-6 text-gray-900 dark:text-white text-center">
          Create your account
        </h2>

        {/* Name */}
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          className="w-full mb-4 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-[#1e293b] px-4 py-2 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
        />

        {/* Email */}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full mb-4 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-[#1e293b] px-4 py-2 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
        />

        {/* Password */}
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full mb-6 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-[#1e293b] px-4 py-2 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
        />

        <button className="w-full py-2.5 rounded-lg 
             bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 
             text-white font-semibold shadow-lg shadow-indigo-300/30 
             transform transition-all duration-300 
             hover:scale-[1.02] hover:shadow-xl hover:shadow-indigo-400/40 
             hover:from-purple-500 hover:via-indigo-500 hover:to-blue-500 
             focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2">
          Sign up
        </button>

        <p className="mt-4 text-sm text-center text-gray-600 dark:text-gray-400">
          Already have an account?{" "}
          <span
            className="text-primary cursor-pointer hover:underline"
            onClick={() => navigate("/")}
          >
            Login
          </span>
        </p>
      </form>
    </div>
  );
}
