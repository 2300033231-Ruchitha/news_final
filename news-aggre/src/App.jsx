import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Saved from "./pages/Saved";

function App() {
  const [savedArticles, setSavedArticles] = useState([]);

  // Add article if not already saved
  const handleSave = (article) => {
    if (!savedArticles.some(a => a.id === article.id)) {
      setSavedArticles([...savedArticles, article]);
    }
  };

  // Remove article by id
  const handleUnsave = (id) => {
    setSavedArticles(savedArticles.filter(a => a.id !== id));
  };

  return (
    <div>
      <Navbar savedCount={savedArticles.length} />
      <Routes>
        <Route path="/" element={<Home onSave={handleSave} />} />
        <Route path="/saved" element={<Saved articles={savedArticles} onUnsave={handleUnsave} />} />
      </Routes>
    </div>
  );
}

export default App;
