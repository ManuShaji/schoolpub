package com.littleangels.controller;

import com.littleangels.model.GalleryImage;
import com.littleangels.service.GalleryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/gallery")
public class GalleryController {
    
    @Autowired
    private GalleryService galleryService;
    
    @GetMapping
    public ResponseEntity<List<GalleryImage>> getAllImages() {
        List<GalleryImage> images = galleryService.getAllImages();
        return ResponseEntity.ok(images);
    }
    
    @GetMapping("/latest")
    public ResponseEntity<List<GalleryImage>> getLatestImages() {
        List<GalleryImage> images = galleryService.getLatestImages();
        return ResponseEntity.ok(images);
    }
    
    @GetMapping("/event/{eventTag}")
    public ResponseEntity<List<GalleryImage>> getImagesByEventTag(@PathVariable String eventTag) {
        List<GalleryImage> images = galleryService.getImagesByEventTag(eventTag);
        return ResponseEntity.ok(images);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<GalleryImage> getImageById(@PathVariable Long id) {
        return galleryService.getImageById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
    
    @PostMapping("/upload")
    public ResponseEntity<GalleryImage> uploadImage(
            @RequestParam("file") MultipartFile file,
            @RequestParam(value = "caption", required = false) String caption,
            @RequestParam(value = "eventTag", required = false) String eventTag) {
        
        try {
            GalleryImage uploadedImage = galleryService.uploadImage(file, caption, eventTag);
            return ResponseEntity.ok(uploadedImage);
        } catch (IOException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @PostMapping("/upload/batch")
    public ResponseEntity<?> uploadMultipleImages(
            @RequestParam("files") List<MultipartFile> files,
            @RequestParam(value = "captions", required = false) List<String> captions,
            @RequestParam(value = "eventTag", required = false) String eventTag) {

        if (files == null || files.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Please provide at least one file"));
        }

        try {
            List<GalleryImage> uploaded = galleryService.uploadImages(files, captions, eventTag);
            return ResponseEntity.ok(uploaded);
        } catch (IOException e) {
            return ResponseEntity.badRequest().body(Map.of("error", "Failed to upload images"));
        }
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteImage(@PathVariable Long id) {
        boolean deleted = galleryService.deleteImage(id);
        if (deleted) {
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }
} 