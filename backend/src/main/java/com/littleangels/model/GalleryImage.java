package com.littleangels.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import java.time.LocalDateTime;

@Entity
@Table(name = "gallery_images")
public class GalleryImage {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @NotBlank(message = "Image URL is required")
    @Column(nullable = false)
    private String imageUrl;
    
    @Column
    private String caption;
    
    @Column(name = "event_tag")
    private String eventTag;
    
    @Column(name = "uploaded_at", nullable = false)
    private LocalDateTime uploadedAt;
    
    // Default constructor
    public GalleryImage() {
        this.uploadedAt = LocalDateTime.now();
    }
    
    // Constructor with parameters
    public GalleryImage(String imageUrl, String caption, String eventTag) {
        this.imageUrl = imageUrl;
        this.caption = caption;
        this.eventTag = eventTag;
        this.uploadedAt = LocalDateTime.now();
    }
    
    // Getters and Setters
    public Long getId() {
        return id;
    }
    
    public void setId(Long id) {
        this.id = id;
    }
    
    public String getImageUrl() {
        return imageUrl;
    }
    
    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }
    
    public String getCaption() {
        return caption;
    }
    
    public void setCaption(String caption) {
        this.caption = caption;
    }
    
    public String getEventTag() {
        return eventTag;
    }
    
    public void setEventTag(String eventTag) {
        this.eventTag = eventTag;
    }
    
    public LocalDateTime getUploadedAt() {
        return uploadedAt;
    }
    
    public void setUploadedAt(LocalDateTime uploadedAt) {
        this.uploadedAt = uploadedAt;
    }
} 