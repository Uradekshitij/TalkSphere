// src/pages/SignUp.jsx
import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const SignUp = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // Use Vite env var or fallback
  const API = import.meta.env.VITE_API_URL || "http://localhost:3000";

  const handleSignUp = async (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !password.trim()) {
      alert("All fields are required");
      return;
    }

    setLoading(true);
    try {
      const payload = { name: name.trim(), email: email.trim(), password };

      console.log("Sending signup to:", `${API}/api/auth/user/register`, payload);
      const res = await axios.post(`${API}/api/auth/user/register`, payload, {
        headers: { "Content-Type": "application/json" },
        timeout: 10000,
      });

      console.log("Signup response:", res.status, res.data);
      if (res.status === 201 || res.status === 200) {
        alert("Account created successfully!");
        navigate("/signin");
      } else {
        alert(res.data?.message || "Registration returned unexpected status.");
      }
    } catch (err) {
      console.error("Signup error:", err);

      // Show friendly message using server error if present
      const serverMsg =
        err?.response?.data?.message ||
        err?.response?.data ||
        err?.message ||
        "Network or server error";

      alert("Registration failed: " + serverMsg);

      // Log full response for debugging
      if (err?.response) console.info("Server response:", err.response);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-black bg-opacity-40">
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 w-80 shadow-lg relative">
        <h2 className="text-2xl font-semibold text-center text-blue-600 mb-4">
          Create Account
        </h2>

        <form onSubmit={handleSignUp} className="flex flex-col space-y-3">
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="p-2 rounded-lg border border-gray-300 dark:border-gray-700 focus:ring-2 focus:ring-blue-500"
            required
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="p-2 rounded-lg border border-gray-300 dark:border-gray-700 focus:ring-2 focus:ring-blue-500"
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="p-2 rounded-lg border border-gray-300 dark:border-gray-700 focus:ring-2 focus:ring-blue-500"
            required
          />

          <button
            type="submit"
            disabled={loading}
            className={`bg-blue-600 text-white rounded-lg py-2 hover:bg-blue-700 transition ${
              loading ? "opacity-70 cursor-not-allowed" : ""
            }`}
          >
            {loading ? "Creating..." : "Sign Up"}
          </button>
        </form>

        <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-4">
          Already have an account?{" "}
          <Link to="/signin" className="text-blue-600 hover:underline">
            Sign In
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignUp;
