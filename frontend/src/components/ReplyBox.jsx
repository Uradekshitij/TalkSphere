import React, { useState } from "react";

const ReplyBox = ({ onReply }) => {
  const [text, setText] = useState("");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onReply(text);
        setText("");
      }}
      className="mt-3 flex space-x-2"
    >
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write a reply..."
        className="flex-grow border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
      />
      <button
        type="submit"
        className="bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700"
      >
        Send
      </button>
    </form>
  );
};

export default ReplyBox;
