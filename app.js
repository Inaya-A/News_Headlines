//application.properties
//newsapi.key=your_api_key_here
//newsapi.url=https://newsapi.org/v2/top-headlines
public class app { 
 public static void main(String[] args) {
 System.out.println("NEWS HEADLINES");
 System.out.println("Accessing real time News headlines using API");
 System.out.println("URL= https:/newsapi.org/docs");
 }
}

package com.example.newsapp.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.client.RestTemplate;

@Configuration
public class AppConfig {

    @Bean
    public RestTemplate restTemplate() {
        return new RestTemplate();
    }
}
package com.example.newsapp.controller;

import com.example.newsapp.model.NewsResponse;
import com.example.newsapp.service.NewsService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class NewsController {

    private final NewsService newsService;

    public NewsController(NewsService newsService) {
        this.newsService = newsService;
    }

    @GetMapping("/headlines")
    public NewsResponse getHeadlines(@RequestParam String country, @RequestParam String category) {
        return newsService.getTopHeadlines(country, category);
    }
}