import React, { useEffect, useState } from "react";
import "../App.css"; // optional if you have common styles here

const Saved = () => {
  const [articles, setArticles] = useState([]);

  // Load saved articles from localStorage when page loads
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("savedArticles")) || [];
    setArticles(saved);
  }, []);

  // ✅ Unsave Article Logic
  const handleUnsave = (url) => {
    const updated = articles.filter((a) => a.url !== url);
    setArticles(updated);
    localStorage.setItem("savedArticles", JSON.stringify(updated));
  };

  return (
    <div className="saved-page">
      <h2 style={{ textAlign: "center", margin: "20px" }}>Saved Articles</h2>

      <div
        className="articles-container"
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          justifyContent: "center",
          padding: "20px",
        }}
      >
        {articles.length === 0 ? (
          <p>No saved articles yet.</p>
        ) : (
          articles.map((article, index) => (
            <div
              key={index}
              className="article-card"
              style={{
                width: "300px",
                border: "1px solid #ddd",
                borderRadius: "10px",
                boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
                overflow: "hidden",
                backgroundColor: "#fff",
              }}
            >
              {article.urlToImage && (
                <img
                  src={article.urlToImage}
                  alt={article.title}
                  style={{
                    width: "100%",
                    height: "180px",
                    objectFit: "cover",
                  }}
                />
              )}
              <div style={{ padding: "10px" }}>
                <h3 style={{ fontSize: "1.1rem", marginBottom: "8px" }}>
                  {article.title}
                </h3>
                <p style={{ fontSize: "0.9rem", color: "#444" }}>
                  {article.description}
                </p>
                <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
                  <a
                    href={article.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ textDecoration: "none" }}
                  >
                    <button
                      style={{
                        backgroundColor: "#007bff",
                        color: "#fff",
                        border: "none",
                        padding: "6px 12px",
                        borderRadius: "5px",
                        cursor: "pointer",
                      }}
                    >
                      Read More
                    </button>
                  </a>
                  <button
                    onClick={() => handleUnsave(article.url)}
                    style={{
                      backgroundColor: "#ff4d4d",
                      color: "#fff",
                      border: "none",
                      padding: "6px 12px",
                      borderRadius: "5px",
                      cursor: "pointer",
                    }}
                  >
                    Unsave
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Saved;
