import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axios from "axios";

const Navbar = () => {
  const { isLoggedIn, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleSignOut = async () => {
    try {
      await axios.get("http://localhost:3000/api/auth/user/logout", { withCredentials: true });
      // clear client-side auth
      logout();
      navigate("/");
    } catch (error) {
      console.log("Logout error:", error);
      // still clear local state to avoid stuck UI if server fails
      logout();
      navigate("/");
    }
  };

  const handleAuthClick = () => {
    if (isLoggedIn) handleSignOut();
    else navigate("/signin");
  };

  return (
    <header className="sticky top-0 z-10 bg-white dark:bg-gray-800 shadow px-6 py-4 flex justify-between items-center">
      <Link to="/" className="text-2xl font-bold text-blue-600 hover:text-blue-700">TalkSphere</Link>

      <nav className="hidden md:flex space-x-6 text-gray-600 dark:text-gray-300">
        <Link to="/" className="hover:text-blue-600 dark:hover:text-blue-400 transition">Home</Link>
        <Link to="/explore" className="hover:text-blue-600 dark:hover:text-blue-400 transition">Explore</Link>
        {isLoggedIn && <Link to="/profile" className="hover:text-blue-600 dark:hover:text-blue-400 transition">Profile</Link>}
      </nav>

      <div className="flex items-center space-x-4">
        {isLoggedIn && (
          <Link to="/create-post" className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition">+ Create Post</Link>
        )}

        <button
          onClick={handleAuthClick}
          className={`${isLoggedIn ? "bg-red-500 hover:bg-red-600" : "bg-blue-600 hover:bg-blue-700"} text-white px-4 py-2 rounded-lg transition`}
        >
          {isLoggedIn ? "Sign Out" : "Sign In"}
        </button>
      </div>
    </header>
  );
};

export default Navbar;
