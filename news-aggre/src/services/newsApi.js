// src/services/newsApi.js

const API_BASE = "http://localhost:7073";   // Backend Spring Boot server

export const fetchNewsByQuery = async (query) => {
  try {
    const response = await fetch(`${API_BASE}/api/news?category=${query}`);

    if (!response.ok) {
      throw new Error("Failed to fetch news");
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching news:", error);
    throw error;
  }
};
