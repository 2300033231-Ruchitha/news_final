import React from 'react';

const SavedArticles = ({ articles }) => {
  return (
    <div>
      <h2>Saved Articles</h2>
      {articles.length > 0 ? (
        articles.map((article, index) => (
          <div key={index}>
            <h3>{article.title}</h3>
            <p>{article.description}</p>
          </div>
        ))
      ) : (
        <p>No saved articles.</p>
      )}
    </div>
  );
};

export default SavedArticles;
