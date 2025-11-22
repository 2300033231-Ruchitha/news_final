import React, { useEffect, useState } from "react";
import "../App.css";
import CategoryFilter from "../components/CategoryFilter";
import SearchBar from "../components/SearchBar";
import { fetchNewsByQuery } from "../services/newsApi";

const Home = () => {
  const [articles, setArticles] = useState([]);
  const [query, setQuery] = useState("latest");
  const [loading, setLoading] = useState(false);
  const [category, setCategory] = useState("");

  const loadNews = async (term) => {
    setLoading(true);
    try {
      const data = await fetchNewsByQuery(term);
      setArticles(data.articles || []);
    } catch (err) {
      console.error("Error fetching news:", err);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadNews(query);
  }, []);

  const handleSearch = (term) => {
    setQuery(term);
    loadNews(term);
  };

  const handleCategoryClick = (cat) => {
    setCategory(cat);
    loadNews(cat);
  };

  const handleSaveArticle = (article) => {
    const savedArticles = JSON.parse(localStorage.getItem("savedArticles")) || [];
    if (!savedArticles.some((a) => a.url === article.url)) {
      savedArticles.push(article);
      localStorage.setItem("savedArticles", JSON.stringify(savedArticles));
      alert("✅ Article saved!");
    } else {
      alert("⚠️ Article already saved!");
    }
  };

  return (
    <div>
      <div className="search-section">
        <SearchBar onSearch={handleSearch} />
      </div>

      <CategoryFilter
        categories={["Sports","Business","Technology","Health","Entertainment","Science"]}
        activeCategory={category}
        onCategoryClick={handleCategoryClick}
      />

      <h2 className="page-title">📰 Latest News</h2>

      <div className="news-grid">
        {loading ? (
          <p>Loading...</p>
        ) : articles.length > 0 ? (
          articles.map((article, i) => (
            <div key={i} className="news-card">
              {article.urlToImage && <img src={article.urlToImage} alt={article.title} />}
              <h3>{article.title}</h3>
              <p>{article.description}</p>
              <div style={{ display: "flex", gap: "10px" }}>
                <a href={article.url} target="_blank" rel="noopener noreferrer">
                  <button>Read More</button>
                </a>
                <button onClick={() => handleSaveArticle(article)}>Save</button>
              </div>
            </div>
          ))
        ) : (
          <p>No news found.</p>
        )}
      </div>
    </div>
  );
};

export default Home;
