package com.littleangels.config;

import com.littleangels.model.AdminUser;
import com.littleangels.model.GalleryImage;
import com.littleangels.model.News;
import com.littleangels.repository.AdminUserRepository;
import com.littleangels.repository.GalleryRepository;
import com.littleangels.repository.NewsRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDate;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private AdminUserRepository adminUserRepository;

    @Autowired
    private NewsRepository newsRepository;

    @Autowired
    private GalleryRepository galleryRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Value("${admin.default-password:admin123}")
    private String defaultAdminPassword;

    @Override
    public void run(String... args) throws Exception {
        // Initialize admin user only if not exists (preserves password changes)
        if (adminUserRepository.findByUsername("admin").isEmpty()) {
            AdminUser adminUser = new AdminUser();
            adminUser.setUsername("admin");
            adminUser.setPassword(passwordEncoder.encode(defaultAdminPassword));
            adminUserRepository.save(adminUser);
            System.out.println("Admin user created: admin/" + defaultAdminPassword);
        } else {
            System.out.println("Admin user already exists, keeping existing password.");
        }

        // Initialize sample news if none exists
        if (newsRepository.count() == 0) {
            News news1 = new News("Welcome to Little Angels High School",
                    "We are delighted to welcome all students and parents to the new academic year. " +
                            "Our school continues to provide excellence in education with a focus on holistic development.");
            news1.setPostedDate(LocalDate.now().minusDays(5));
            newsRepository.save(news1);

            News news2 = new News("Annual Sports Day Success",
                    "Our annual sports day was a tremendous success with students participating in various events. " +
                            "Congratulations to all winners and participants!");
            news2.setPostedDate(LocalDate.now().minusDays(10));
            newsRepository.save(news2);

            News news3 = new News("Science Fair Highlights",
                    "The school science fair showcased amazing projects from our talented students. " +
                            "The event was attended by parents and local community members.");
            news3.setPostedDate(LocalDate.now().minusDays(15));
            newsRepository.save(news3);

            System.out.println("Sample news articles created");
        }

        // Initialize sample gallery images if none exists
        if (galleryRepository.count() == 0) {
            GalleryImage img1 = new GalleryImage(
                    "https://images.unsplash.com/photo-1523050854058-8df90110c9e1?w=800",
                    "Students in classroom", "Academic");
            galleryRepository.save(img1);

            GalleryImage img2 = new GalleryImage(
                    "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=800",
                    "Sports day celebration", "Sports");
            galleryRepository.save(img2);

            GalleryImage img3 = new GalleryImage(
                    "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800",
                    "Science fair project", "Science");
            galleryRepository.save(img3);

            System.out.println("Sample gallery images created");
        }
    }
}