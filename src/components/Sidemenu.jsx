import React, { useState, useEffect } from "react";
import { apis } from "../data/data,js"; // fixed typo

const Sidemenu = ({ setStore }) => {
  const [searchItem, setSearchItem] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Function to filter by category
  const filterByCategory = (cat) => {
    setSelectedCategory(cat); // store selected category
  };

  // Effect runs whenever searchItem or selectedCategory changes
  useEffect(() => {
    let filteredList = apis;

    // Filter by category if not "All"
    if (selectedCategory !== "All") {
      filteredList = filteredList.filter(
        (item) => item.category === selectedCategory
      );
    }

    // Filter by search input (title or description)
    if (searchItem.trim() !== "") {
      filteredList = filteredList.filter(
        (item) =>
          item.title.toLowerCase().includes(searchItem.toLowerCase()) ||
          item.description.toLowerCase().includes(searchItem.toLowerCase())
      );
    }

    setStore(filteredList); // update parent state
  }, [searchItem, selectedCategory, setStore]);

  return (
    <div className="w-[20%] bg-gray-300 h-screen p-3">
      {/* Search Input */}
      <input
        type="text"
        placeholder="Search..."
        className="border w-full p-2 rounded"
        value={searchItem}
        onChange={(e) => setSearchItem(e.target.value)}
      />

      {/* Categories */}
      <h4 className="font-semibold mt-5 mb-2">Categories</h4>
      <ul className="space-y-2">
        {["All", "Sandbox", "Sports", "Shooter", "Gaming", "Adventure"].map(
          (cat) => (
            <li key={cat}>
              <button
                onClick={() => filterByCategory(cat)}
                className={`w-full text-left hover:text-yellow-600 ${
                  selectedCategory === cat ? "font-bold text-yellow-600" : ""
                }`}
              >
                {cat}
              </button>
            </li>
          )
        )}
      </ul>
    </div>
  );
};

export default Sidemenu;
