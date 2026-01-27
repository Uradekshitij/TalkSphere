import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ReplyBox from "../components/ReplyBox";

const PostDetail = () => {
  const { id } = useParams();

  const [postData, setPostData] = useState(null);
  const [upvotes, setUpvotes] = useState(0);
  const [replies, setReplies] = useState([]);
  const [showReplyBox, setShowReplyBox] = useState(false);

  // 🔹 Fetch post
  useEffect(() => {
    const getPost = async () => {
      try {
        const response = await axios.get(
          `http://localhost:3000/api/post/${id}`,
          { withCredentials: true }
        );

        setPostData(response.data);
        setUpvotes(response.data.upvotes || 0);
        setReplies(response.data.replies || []);
      } catch (error) {
        console.log("Error in PostDetails.jsx:", error.message);
      }
    };

    getPost();
  }, [id]);

  if (!postData) {
    return (
      <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
        <Navbar />
        <main className="flex-grow flex items-center justify-center">
          <h2 className="text-2xl font-semibold">Post not found 😔</h2>
        </main>
        <Footer />
      </div>
    );
  }

  const handleUpvote = () => setUpvotes((prev) => prev + 1);

  const handleReply = (text) => {
    if (!text.trim()) return;
    setReplies((prev) => [...prev, text]);
    setShowReplyBox(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      <Navbar />

      {/* ================= POST CONTENT (NARROW) ================= */}
      <main className="flex-grow px-6 py-8">
        <div className="max-w-3xl mx-auto">
          {/* 🧱 Post Header */}
          <h2 className="text-3xl font-bold text-blue-600 mb-2">
            {postData.title}
          </h2>
          <p className="text-gray-700 dark:text-gray-300 mb-6">
            {postData.snippet}
          </p>

          {/* 💬 Actions */}
          <div className="flex space-x-4 mb-6 text-gray-600 dark:text-gray-300">
            <button
              onClick={handleUpvote}
              className="flex items-center space-x-2 hover:text-blue-600"
            >
              <span>👍</span>
              <span>{upvotes} Upvotes</span>
            </button>

            <button
              onClick={() => setShowReplyBox(!showReplyBox)}
              className="flex items-center space-x-2 hover:text-blue-600"
            >
              <span>💬</span>
              <span>Add Reply</span>
            </button>
          </div>

          {/* ✍️ Reply Box */}
          {showReplyBox && <ReplyBox onReply={handleReply} />}
        </div>

        {/* ================= REPLIES SECTION (WIDE + CENTERED) ================= */}
        <div className="mt-10">
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-4 text-center">
            All Replies ({replies.length})
          </h3>

          <div className="flex justify-center">
            <div className="w-full max-w-6xl">
              <div className="border-l-2 border-gray-300 dark:border-gray-700 pl-4">
                {replies.length === 0 ? (
                  <p className="text-gray-500 italic text-center">
                    No replies yet. Be the first to comment!
                  </p>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {replies.map((r, i) => (
                      <div
                        key={i}
                        className="flex items-start space-x-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 shadow-sm hover:shadow-md transition"
                      >
                        {/* Avatar */}
                        <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold">
                          {r.charAt(0).toUpperCase()}
                        </div>

                        {/* Content */}
                        <div className="flex flex-col">
                          <div className="flex items-center space-x-2">
                            <span className="font-medium text-gray-800 dark:text-gray-100">
                              User{i + 1}
                            </span>
                            <span className="text-xs text-gray-500 dark:text-gray-400">
                              • just now
                            </span>
                          </div>
                          <p className="text-gray-700 dark:text-gray-300 mt-1">
                            {r}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* 🔙 Back link */}
        <div className="mt-10 text-center">
          <Link
            to="/"
            className="inline-block text-blue-600 hover:underline font-medium"
          >
            ← Back to Discussions
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default PostDetail;
