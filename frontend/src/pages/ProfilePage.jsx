import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const ProfilePage = () => {
  const myPosts = [
    { title: "Learning MERN Stack", upvotes: 15 },
    { title: "Understanding React Hooks", upvotes: 20 },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      <Navbar />
      <main className="flex-grow px-6 py-8">
        <h2 className="text-2xl font-bold text-blue-600 mb-4">My Profile</h2>
        <p className="text-gray-600 dark:text-gray-300 mb-6">Kshitij Urade — Joined March 2025</p>

        <h3 className="font-semibold mb-3">My Posts</h3>
        <ul className="space-y-3">
          {myPosts.map((p, i) => (
            <li key={i} className="p-4 bg-white dark:bg-gray-800 rounded-lg shadow">
              {p.title} — 👍 {p.upvotes} Upvotes
            </li>
          ))}
        </ul>
      </main>
      <Footer />
    </div>
  );
};

export default ProfilePage;
