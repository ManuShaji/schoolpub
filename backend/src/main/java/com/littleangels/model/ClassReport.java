package com.littleangels.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import java.time.LocalDateTime;

@Entity
@Table(name = "class_reports")
public class ClassReport {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Class is required")
    @Column(nullable = false)
    private String studentClass;

    @Column
    private String section;

    @NotBlank(message = "Category is required")
    @Column(nullable = false)
    private String category; // "Report Card", "Attendance Report", "Study Material", "Marks CSV"

    @Column(name = "exam_type")
    private String examType; // Optional: Mid-term, Final, etc.

    @NotBlank(message = "Academic year is required")
    @Column(name = "academic_year", nullable = false)
    private String academicYear;

    @NotBlank(message = "File URL is required")
    @Column(name = "pdf_url", nullable = false)
    private String fileUrl; // Cloudinary URL for PDF or CSV

    @Column
    private String title;

    @Column(name = "uploaded_at", nullable = false)
    private LocalDateTime uploadedAt;

    // Default constructor
    public ClassReport() {
        this.uploadedAt = LocalDateTime.now();
    }

    // Constructor with parameters
    public ClassReport(String studentClass, String section, String category, String examType, String academicYear,
            String fileUrl, String title) {
        this.studentClass = studentClass;
        this.section = section;
        this.category = category;
        this.examType = examType;
        this.academicYear = academicYear;
        this.fileUrl = fileUrl;
        this.title = title;
        this.uploadedAt = LocalDateTime.now();
    }

    // Getters and Setters
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getStudentClass() {
        return studentClass;
    }

    public void setStudentClass(String studentClass) {
        this.studentClass = studentClass;
    }

    public String getSection() {
        return section;
    }

    public void setSection(String section) {
        this.section = section;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public String getExamType() {
        return examType;
    }

    public void setExamType(String examType) {
        this.examType = examType;
    }

    public String getAcademicYear() {
        return academicYear;
    }

    public void setAcademicYear(String academicYear) {
        this.academicYear = academicYear;
    }

    public String getFileUrl() {
        return fileUrl;
    }

    public void setFileUrl(String fileUrl) {
        this.fileUrl = fileUrl;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public LocalDateTime getUploadedAt() {
        return uploadedAt;
    }

    public void setUploadedAt(LocalDateTime uploadedAt) {
        this.uploadedAt = uploadedAt;
    }
}
