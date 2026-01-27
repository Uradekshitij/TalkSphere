import React, { useState } from "react";
import { Link } from "react-router-dom";
import ReplyBox from "./ReplyBox";

const PostCard = ({ post, layout }) => {
  const [upvotes, setUpvotes] = useState(post.upvotes || 0);
  const [replies, setReplies] = useState(post.replies || []);
  const [showReplies, setShowReplies] = useState(false);
  const [showReplyBox, setShowReplyBox] = useState(false);

  // 👍 Upvote Handler
  const handleUpvote = () => setUpvotes((prev) => prev + 1);

  // 💬 Reply Submission
  const handleReply = (text) => {
    if (text.trim() === "") return;
    setReplies([...replies, text]);
    setShowReplies(true); // auto open replies
    setShowReplyBox(false);
  };

  return (
    <article
      className={`p-5 bg-white dark:bg-gray-800 rounded-xl shadow hover:shadow-md transition ${
        layout === "list" ? "flex flex-col sm:flex-row justify-between" : ""
      }`}
    >
      {/* Post Content */}
      <div>
        {/* Post Title (Clickable to detail page) */}
        <Link to={`/post/${post._id}`}>
          <h2 className="font-semibold text-lg text-blue-600 hover:underline">
            {post.title}
          </h2>
        </Link>

        <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
          {post.snippet}
        </p>

        {/* Toggle Replies */}
        {replies.length > 0 && (
          <button
            onClick={() => setShowReplies(!showReplies)}
            className="text-sm text-blue-600 mt-3 hover:underline"
          >
            {showReplies
              ? `Hide Replies (${replies.length})`
              : `View Replies (${replies.length})`}
          </button>
        )}

        {/* 🧵 Styled Replies Section */}
        {showReplies && replies.length > 0 && (
          <div className="mt-3 space-y-3 border-l-2 border-gray-300 dark:border-gray-700 pl-3">
            {replies.map((r, i) => (
              <div
                key={i}
                className="flex items-start space-x-3 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-3 shadow-sm hover:shadow-md transition"
              >
                {/* Avatar Circle */}
                <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold text-sm">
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

        {/* ✍️ Reply Box */}
        {showReplyBox && <ReplyBox onReply={handleReply} />}
      </div>

      {/* Buttons Section */}
      <div className="flex justify-between mt-3 text-gray-500 dark:text-gray-400 text-sm">
        <button
          onClick={handleUpvote}
          className="hover:text-blue-600 transition"
        >
          👍 {upvotes} Upvotes
        </button>
        <button
          onClick={() => setShowReplyBox(!showReplyBox)}
          className="hover:text-blue-600 transition"
        >
          💬 Reply
        </button>
      </div>
    </article>
  );
};

export default PostCard;
