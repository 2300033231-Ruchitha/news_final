import React from "react";
import ArticleCard from "./ArticleCard";

const NewsList = ({ articles, onSave }) => {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "20px", padding: "20px" }}>
      {articles.map(article => (
        <ArticleCard key={article.id} article={article} onSave={onSave} />
      ))}
    </div>
  );
};

export default NewsList;
