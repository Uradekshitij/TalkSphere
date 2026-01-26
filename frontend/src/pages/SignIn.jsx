import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
const SignIn = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { login } = useAuth();

  const handleSignIn = async (e) => {
  e.preventDefault();

  try {
    const response = await axios.post(
      "http://localhost:3000/api/auth/user/login",
      { email, password },
      { withCredentials: true }
    );

    const user = response.data.user;

    if (!user) {
      alert("Login failed");
      return;
    }

    // Use user.id as token
    login(user.id, user);

    alert("Login successful");
    navigate("/");
  } catch (error) {
    console.log(error);
    alert("Server error");
  }
};

  return (
    <div className="min-h-screen flex justify-center items-center bg-black bg-opacity-40">
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 w-80 shadow-lg relative">
        {/* Title */}
        <h2 className="text-2xl font-semibold text-center text-blue-600 mb-4">
          Welcome Back
        </h2>

        {/* Sign In Form */}
        <form onSubmit={handleSignIn} className="flex flex-col space-y-3">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="p-2 rounded-lg border border-gray-300 dark:border-gray-700 focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="p-2 rounded-lg border border-gray-300 dark:border-gray-700 focus:ring-2 focus:ring-blue-500"
          />

          <button
            type="submit"
            className="bg-blue-600 text-white rounded-lg py-2 hover:bg-blue-700 transition"
          >
            Sign In
          </button>
        </form>

        {/* Link to Sign Up */}
        <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-4">
          Don't have an account?{" "}
          <Link to="/signup" className="text-blue-600 hover:underline">
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignIn;
