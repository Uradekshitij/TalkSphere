import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const ExplorePage = () => {
  const trending = [
    { id: 1, title: "Best JavaScript frameworks", upvotes: 70 },
    { id: 2, title: "AI in web design", upvotes: 55 },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      <Navbar />
      <main className="flex-grow px-6 py-8">
        <h2 className="text-2xl font-bold text-blue-600 mb-6">🔥 Trending Discussions</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {trending.map((topic) => (
            <div key={topic.id} className="p-5 bg-white dark:bg-gray-800 rounded-xl shadow">
              <h3 className="font-semibold text-lg">{topic.title}</h3>
              <p className="text-sm text-gray-500 mt-2">👍 {topic.upvotes} Upvotes</p>
            </div>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ExplorePage;
