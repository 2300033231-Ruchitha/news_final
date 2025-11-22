import React from "react";

const ReadMoreModal = ({ article, onClose }) => {
  return (
    <div style={{
      position: "fixed", top: 0, left: 0, width: "100%", height: "100%",
      background: "rgba(0,0,0,0.5)", display: "flex", justifyContent: "center", alignItems: "center"
    }}>
      <div style={{ background: "#fff", padding: "20px", borderRadius: "10px", width: "500px" }}>
        <h2>{article.title}</h2>
        <p>{article.content}</p>
        <a href={article.url} target="_blank" rel="noreferrer">Go to source</a>
        <br />
        <button onClick={onClose} style={{ marginTop: "10px" }}>Close</button>
      </div>
    </div>
  );
};

export default ReadMoreModal;
