package com.littleangels.repository;

import com.littleangels.model.News;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface NewsRepository extends JpaRepository<News, Long> {
    
    // Find all news ordered by posted date (newest first)
    List<News> findAllByOrderByPostedDateDesc();
    
    // Find latest news (limit to 5 for homepage)
    List<News> findTop5ByOrderByPostedDateDesc();
} 