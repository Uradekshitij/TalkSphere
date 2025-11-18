import React from "react";

const SearchBar = ({ layout, setLayout }) => {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-center gap-3 px-6 py-4">
      <input
        type="text"
        placeholder="Search discussions..."
        className="w-full sm:w-2/3 p-3 rounded-lg border border-gray-300 dark:border-gray-700 focus:ring-2 focus:ring-blue-500"
      />
      <div className="flex space-x-3">
        <select className="p-3 rounded-lg border border-gray-300 dark:border-gray-700">
          <option>Newest</option>
          <option>Most Upvoted</option>
        </select>
        <button
          onClick={() => setLayout(layout === "grid" ? "list" : "grid")}
          className="bg-gray-200 dark:bg-gray-700 px-3 py-2 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600"
        >
          {layout === "grid" ? "List View" : "Grid View"}
        </button>
      </div>
    </div>
  );
};

export default SearchBar;
