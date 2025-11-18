import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ReplyBox from "../components/ReplyBox";

const samplePosts = [
  {
    id: 1,
    title: "How to optimize React performance?",
    snippet: "Share your techniques for improving rendering speed...",
    replies: ["Use memoization", "Avoid unnecessary re-renders"],
    upvotes: 42,
  },
  {
    id: 2,
    title: "Best Tailwind tips?",
    snippet: "Drop your favorite styling patterns and utilities.",
    replies: ["Try using @apply for reusable styles!"],
    upvotes: 10,
  },
];

const PostDetail = () => {
  const { id } = useParams();
  const postData = samplePosts.find((p) => p.id === parseInt(id));

  const [upvotes, setUpvotes] = useState(postData?.upvotes || 0);
  const [replies, setReplies] = useState(postData?.replies || []);
  const [showReplyBox, setShowReplyBox] = useState(false);

  if (!postData) {
    return (
      <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
        <Navbar />
        <main className="flex-grow flex flex-col items-center justify-center text-gray-600 dark:text-gray-300">
          <h2 className="text-2xl font-semibold mb-2">Post not found 😔</h2>
          <Link to="/" className="text-blue-600 hover:underline">
            Back to Home
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const handleUpvote = () => setUpvotes((prev) => prev + 1);

  const handleReply = (text) => {
    if (text.trim() === "") return;
    setReplies([...replies, text]);
    setShowReplyBox(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 dark:bg-gray-900">
      <Navbar />

      <main className="flex-grow px-6 py-8 max-w-3xl mx-auto">
        {/* 🧱 Post Header */}
        <h2 className="text-3xl font-bold text-blue-600 mb-2">{postData.title}</h2>
        <p className="text-gray-700 dark:text-gray-300 mb-6">{postData.snippet}</p>

        {/* 💬 Actions: Upvote + Reply */}
        <div className="flex space-x-4 mb-6 text-gray-600 dark:text-gray-300">
          <button
            onClick={handleUpvote}
            className="flex items-center space-x-2 hover:text-blue-600 transition"
          >
            <span>👍</span>
            <span>{upvotes} Upvotes</span>
          </button>

          <button
            onClick={() => setShowReplyBox(!showReplyBox)}
            className="flex items-center space-x-2 hover:text-blue-600 transition"
          >
            <span>💬</span>
            <span>Add Reply</span>
          </button>
        </div>

        {/* ✍️ Reply Box */}
        {showReplyBox && <ReplyBox onReply={handleReply} />}

        {/* 🧵 Replies Section */}
        <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mt-8 mb-3">
          All Replies ({replies.length})
        </h3>

        {replies.length === 0 ? (
          <p className="text-gray-500 italic">No replies yet. Be the first to comment!</p>
        ) : (
          <div className="mt-4 space-y-4 border-l-2 border-gray-300 dark:border-gray-700 pl-4">
            {replies.map((r, i) => (
              <div
                key={i}
                className="flex items-start space-x-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 shadow-sm hover:shadow-md transition"
              >
                {/* User Avatar */}
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold">
                  {r.charAt(0).toUpperCase()}
                </div>

                {/* Reply Content */}
                <div className="flex flex-col">
                  <div className="flex items-center space-x-2">
                    <span className="font-medium text-gray-800 dark:text-gray-100">
                      User{i + 1}
                    </span>
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      • just now
                    </span>
                  </div>
                  <p className="text-gray-700 dark:text-gray-300 mt-1">{r}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 🔙 Back link */}
        <div className="mt-8">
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
