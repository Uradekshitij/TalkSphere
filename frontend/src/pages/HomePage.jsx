import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PostCard from "../components/PostCard";
import { usePosts } from "../context/PostContext";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

const HomePage = () => {

  const navigate = useNavigate();
  const { isLoggedIn} = useAuth();
  const [posts, setPosts] = useState([]);
  // const { posts } = usePosts();
  const [layout, setLayout] = useState("grid");
  const [search, setSearch] = useState("");

  useEffect(() => {
    const getAllPost = async () => {
      try {
        const response = await axios.get("http://localhost:3000/api/post/all-posts", {withCredentials:true});
        setPosts(response.data);
        console.log(posts);
      } catch (error) {
        console.log("Error in getAllPost-Home.jsx :",error.message);
      }
    }
    getAllPost()
  },[])

  // 🧠 Search filter
  const displayedPosts = useMemo(() => {
    let arr = Array.isArray(posts) ? posts.slice() : [];
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      arr = arr.filter(
        (p) =>
          (p.title && p.title.toLowerCase().includes(q)) ||
          (p.snippet && p.snippet.toLowerCase().includes(q))
      );
    }
    return arr;
  }, [posts, search]);
  const isSignedHandler = () => {
    if(isLoggedIn) {
      navigate("/create-post");
    }else {
      navigate("/signin");
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      <Navbar />

      <main className="flex-grow px-6 py-8 max-w-6xl mx-auto w-full">
        {/* Header + Controls */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-200">
            Latest Discussions 💬
          </h1>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
            {/* Search bar */}
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search posts..."
              className="w-full sm:w-64 px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:ring-2 focus:ring-blue-500"
            />

            {/* 🧱 Layout toggle */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setLayout("grid")}
                className={`p-2 rounded-lg border ${
                  layout === "grid"
                    ? "bg-blue-600 text-white border-blue-600"
                    : "border-gray-300 dark:border-gray-700 text-gray-600 dark:text-gray-300"
                }`}
                aria-label="Grid view"
              >
                ⬜
              </button>
              <button
                onClick={() => setLayout("list")}
                className={`p-2 rounded-lg border ${
                  layout === "list"
                    ? "bg-blue-600 text-white border-blue-600"
                    : "border-gray-300 dark:border-gray-700 text-gray-600 dark:text-gray-300"
                }`}
                aria-label="List view"
              >
                ☰
              </button>
            </div>

            {/* ➕ Create Post Button */}
            <Link
              to={`${isLoggedIn ? "/create-post" : "/signin"}`}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition text-sm font-medium"
              // onClick={isSignedHandler}
            >
              + Create Post
            </Link>
          </div>
        </div>

        {/* 🧱 Posts Section */}
        {displayedPosts.length === 0 ? (
          <p className="text-gray-500 italic text-center">No posts found.</p>
        ) : layout === "grid" ? (
          <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {displayedPosts.map((post) => (
              <PostCard key={post._id} post={post} layout="grid" />
            ))}
          </div>
        ) : (
          <div className="flex flex-col gap-5">
            {displayedPosts.map((post) => (
              <PostCard key={post.id} post={post} layout="list" />
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default HomePage;
