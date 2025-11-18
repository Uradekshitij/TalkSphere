import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { usePosts } from "../context/PostContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import axios from "axios"

const CreatePost = () => {
  const [title, setTitle] = useState("");
  const [description, setDescriptiont] = useState("");
  const { addPost } = usePosts();
  const navigate = useNavigate();

  const handleSubmit =async (e) => {
    e.preventDefault();

    if (!title.trim() || !description.trim()) {
      alert("Please fill in all fields");
      return;
    }

    const newPost = {
      title,
      description,
    };
    const response = await axios.post("http://localhost:3000/api/post/new-post",newPost, { withCredentials: true });
    console.log(response);

    addPost(newPost);
    navigate("/"); // redirect to HomePage
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      <Navbar />

      <main className="flex-grow px-6 py-10 max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-blue-600 mb-6">Create a New Post</h2>

        <form
          onSubmit={handleSubmit}
          className="bg-white dark:bg-gray-800 shadow-md rounded-xl p-6 space-y-4"
        >
          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
              Post Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter your post title"
              className="w-full border border-gray-300 dark:border-gray-700 p-2 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2 text-gray-700 dark:text-gray-300">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescriptiont(e.target.value)}
              placeholder="Write your discussion details..."
              rows="4"
              className="w-full border border-gray-300 dark:border-gray-700 p-2 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Post Discussion
          </button>
        </form>
      </main>

      <Footer />
    </div>
  );
};

export default CreatePost;
