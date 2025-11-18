import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  // ✅ Load user from localStorage when app starts
  useEffect(() => {
    const storedUser = localStorage.getItem("talksphere-user");
    if (storedUser) setUser(JSON.parse(storedUser));
  }, []);

  const handleSignOut = () => {
    localStorage.removeItem("talksphere-user");
    setUser(null);
    alert("SignOut successfully!");
    navigate("/");
  };

  const handleAuthClick = () => {
    if (user) {
      // Already signed in — open profile options
      handleSignOut();
    } else {
      // Not signed in — go to SignIn page
      navigate("/signin");
    }
  };

  return (
    <header className="sticky top-0 z-10 bg-white dark:bg-gray-800 shadow px-6 py-4 flex justify-between items-center">
      {/* Logo */}
      <Link
        to="/"
        className="text-2xl font-bold text-blue-600 hover:text-blue-700"
      >
        TalkSphere
      </Link>

      {/* Navigation Links */}
      <nav className="hidden md:flex space-x-6 text-gray-600 dark:text-gray-300">
        <Link
          to="/"
          className="hover:text-blue-600 dark:hover:text-blue-400 transition"
        >
          Home
        </Link>
        <Link
          to="/explore"
          className="hover:text-blue-600 dark:hover:text-blue-400 transition"
        >
          Explore
        </Link>
        <Link
          to="/profile"
          className="hover:text-blue-600 dark:hover:text-blue-400 transition"
        >
          Profile
        </Link>
      </nav>

      {/* Right Section */}
      <div className="flex items-center space-x-4">
        {user && (
          <Link
            to="/create-post"
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
          >
            + Create Post
          </Link>
        )}

        {/* Single Auth Button */}
        <button
          onClick={handleAuthClick}
          className={`${
            user
              ? "bg-red-500 hover:bg-red-600"
              : "bg-blue-600 hover:bg-blue-700"
          } text-white px-4 py-2 rounded-lg transition`}
        >
          {user ? "Sign Out" : "Sign In"}
        </button>
      </div>
    </header>
  );
};

export default Navbar;
