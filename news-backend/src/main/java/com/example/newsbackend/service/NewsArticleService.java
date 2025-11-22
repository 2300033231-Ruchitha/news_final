package com.example.newsbackend.service;

import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class NewsArticleService {

    public String fetchLatestNews(String category) {
        try {
            String apiKey = "6c9164daa8f94f88b64806564083e670";
            String url = "https://newsapi.org/v2/top-headlines?country=us"
                    + (category != null ? "&category=" + category : "")
                    + "&apiKey=" + apiKey;

            RestTemplate restTemplate = new RestTemplate();
            return restTemplate.getForObject(url, String.class);
        } catch (Exception e) {
            e.printStackTrace();
            return "{\"error\": \"Failed to fetch news from external API\"}";
        }
    }
}
