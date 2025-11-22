package com.example.newsbackend.controller;

import com.example.newsbackend.service.NewsArticleService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins = "http://localhost:5173") // frontend
@RequestMapping("/api/news")
public class NewsArticleController {

    private final NewsArticleService newsService;

    public NewsArticleController(NewsArticleService newsService) {
        this.newsService = newsService;
    }

    @GetMapping
    public ResponseEntity<String> getNews(@RequestParam(required = false) String category) {
        String news = newsService.fetchLatestNews(category);
        return ResponseEntity.ok(news);
    }
}
