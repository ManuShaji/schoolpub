package com.littleangels.repository;

import com.littleangels.model.GalleryImage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface GalleryRepository extends JpaRepository<GalleryImage, Long> {
    
    // Find all images ordered by upload date (newest first)
    List<GalleryImage> findAllByOrderByUploadedAtDesc();
    
    // Find images by event tag
    List<GalleryImage> findByEventTagOrderByUploadedAtDesc(String eventTag);
    
    // Find latest images (limit to 6 for homepage)
    List<GalleryImage> findTop6ByOrderByUploadedAtDesc();
} 