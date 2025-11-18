import React, { createContext, useState, useContext } from "react";

const PostContext = createContext();

export const PostProvider = ({ children }) => {
  const [posts, setPosts] = useState([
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
  ]);

  const addPost = (newPost) => {
    setPosts((prev) => [newPost, ...prev]);
  };

  return (
    <PostContext.Provider value={{ posts, addPost }}>
      {children}
    </PostContext.Provider>
  );
};

export const usePosts = () => useContext(PostContext);
