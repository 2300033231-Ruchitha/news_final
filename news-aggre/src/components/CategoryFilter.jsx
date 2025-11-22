import React from "react";
import "./CategoryFilter.css";

const CategoryFilter = ({ categories, activeCategory, onCategoryClick }) => {
  return (
    <div className="category-buttons">
      {categories.map((cat) => (
        <button
          key={cat}
          className={activeCategory === cat ? "active" : ""}
          onClick={() => onCategoryClick(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
