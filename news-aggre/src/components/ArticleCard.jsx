import React from "react";

const ArticleCard = ({ article }) => {
  const handleSave = () => {
    const savedArticles = JSON.parse(localStorage.getItem("savedArticles")) || [];
    const isAlreadySaved = savedArticles.some(a => a.url === article.url);

    if (!isAlreadySaved) {
      savedArticles.push(article);
      localStorage.setItem("savedArticles", JSON.stringify(savedArticles));
      alert("Article saved!");
    } else {
      alert("Already saved!");
    }
  };

  return (
    <div className="article-card">
      <img src={article.urlToImage} alt={article.title} />
      <h3>{article.title}</h3>
      <p>{article.description}</p>
      <div className="card-buttons">
        <a href={article.url} target="_blank" rel="noopener noreferrer" className="read-btn">Read More</a>
        <button onClick={handleSave} className="save-btn">Save</button>
      </div>
    </div>
  );
};

export default ArticleCard;
