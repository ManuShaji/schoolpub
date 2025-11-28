package com.littleangels.service;

import com.littleangels.model.GalleryImage;
import com.littleangels.repository.GalleryRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
public class GalleryService {

    @Autowired
    private GalleryRepository galleryRepository;

    @Autowired
    private FileStorageService fileStorageService;

    public List<GalleryImage> getAllImages() {
        return galleryRepository.findAllByOrderByUploadedAtDesc();
    }

    public List<GalleryImage> getLatestImages() {
        return galleryRepository.findTop6ByOrderByUploadedAtDesc();
    }

    public List<GalleryImage> getImagesByEventTag(String eventTag) {
        return galleryRepository.findByEventTagOrderByUploadedAtDesc(eventTag);
    }

    public Optional<GalleryImage> getImageById(Long id) {
        return galleryRepository.findById(id);
    }

    public GalleryImage uploadImage(MultipartFile file, String caption, String eventTag) throws IOException {
        // Store file using FileStorageService
        String filename = fileStorageService.storeFile(file, "gallery", null);

        // Store the relative URL
        String imageUrl = "/api/files/gallery/" + filename;

        GalleryImage galleryImage = new GalleryImage(imageUrl, caption, eventTag);
        return galleryRepository.save(galleryImage);
    }

    public List<GalleryImage> uploadImages(List<MultipartFile> files, List<String> captions, String eventTag)
            throws IOException {
        List<GalleryImage> savedImages = new ArrayList<>();
        for (int i = 0; i < files.size(); i++) {
            MultipartFile file = files.get(i);
            String caption = null;
            if (captions != null && captions.size() > i) {
                caption = captions.get(i);
            }
            savedImages.add(uploadImage(file, caption, eventTag));
        }
        return savedImages;
    }

    public boolean deleteImage(Long id) {
        Optional<GalleryImage> optionalImage = galleryRepository.findById(id);
        if (optionalImage.isPresent()) {
            GalleryImage image = optionalImage.get();

            // Delete from local storage
            try {
                String imageUrl = image.getImageUrl();
                if (imageUrl != null && imageUrl.startsWith("/api/files/gallery/")) {
                    String filename = imageUrl.replace("/api/files/gallery/", "");
                    fileStorageService.deleteFile("gallery", filename);
                }
            } catch (Exception e) {
                System.err.println("Error deleting file from local storage: " + e.getMessage());
            }

            // Delete from database
            galleryRepository.deleteById(id);
            return true;
        }
        return false;
    }
}