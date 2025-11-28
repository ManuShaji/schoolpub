package com.littleangels.service;

import com.littleangels.model.News;
import com.littleangels.repository.NewsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class NewsService {
    
    @Autowired
    private NewsRepository newsRepository;
    
    public List<News> getAllNews() {
        return newsRepository.findAllByOrderByPostedDateDesc();
    }
    
    public List<News> getLatestNews() {
        return newsRepository.findTop5ByOrderByPostedDateDesc();
    }
    
    public Optional<News> getNewsById(Long id) {
        return newsRepository.findById(id);
    }
    
    public News createNews(News news) {
        return newsRepository.save(news);
    }
    
    public News updateNews(Long id, News newsDetails) {
        Optional<News> optionalNews = newsRepository.findById(id);
        if (optionalNews.isPresent()) {
            News news = optionalNews.get();
            news.setTitle(newsDetails.getTitle());
            news.setContent(newsDetails.getContent());
            return newsRepository.save(news);
        }
        return null;
    }
    
    public boolean deleteNews(Long id) {
        if (newsRepository.existsById(id)) {
            newsRepository.deleteById(id);
            return true;
        }
        return false;
    }
} 