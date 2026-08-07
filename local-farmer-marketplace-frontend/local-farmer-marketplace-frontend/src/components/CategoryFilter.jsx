import React from "react";
import "./CategoryFilter.css";

function CategoryFilter({ category, setCategory }) {
  return (
    <div className="category-container">

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >

        <option value="">All Categories</option>

        <option value="Vegetable">🥕 Vegetable</option>

        <option value="Fruit">🍎 Fruit</option>

        <option value="Dairy">🥛 Dairy</option>

        <option value="Grains">🌾 Grains</option>

        <option value="Organic">🌿 Organic</option>

      </select>

    </div>
  );
}

export default CategoryFilter;