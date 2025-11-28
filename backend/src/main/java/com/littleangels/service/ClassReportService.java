package com.littleangels.service;

import com.littleangels.model.ClassReport;
import com.littleangels.repository.ClassReportRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.Optional;

@Service
public class ClassReportService {

    @Autowired
    private ClassReportRepository classReportRepository;

    @Autowired
    private FileStorageService fileStorageService;

    // Upload file (PDF or CSV) to local storage
    public ClassReport uploadReport(MultipartFile file, String studentClass, String section,
            String category, String examType, String academicYear, String title) throws IOException {

        // Store file using FileStorageService
        String filename = fileStorageService.storeFile(file, "class-reports", null);

        // Store the relative URL (frontend will access via
        // /api/files/class-reports/{filename})
        String fileUrl = "/api/files/class-reports/" + filename;

        // Create and save ClassReport
        ClassReport report = new ClassReport(studentClass, section, category, examType, academicYear, fileUrl, title);
        return classReportRepository.save(report);
    }

    // Get reports by class and academic year
    public List<ClassReport> getReportsByClass(String studentClass, String academicYear) {
        return classReportRepository.findByStudentClassAndAcademicYearOrderByUploadedAtDesc(studentClass, academicYear);
    }

    // Get reports by class, section, and academic year
    public List<ClassReport> getReportsByClassAndSection(String studentClass, String section, String academicYear) {
        return classReportRepository.findByStudentClassAndSectionAndAcademicYearOrderByUploadedAtDesc(
                studentClass, section, academicYear);
    }

    // Get all reports for an academic year
    public List<ClassReport> getReportsByYear(String academicYear) {
        return classReportRepository.findByAcademicYearOrderByStudentClassAscSectionAsc(academicYear);
    }

    // Get latest reports
    public List<ClassReport> getLatestReports() {
        return classReportRepository.findTop10ByOrderByUploadedAtDesc();
    }

    // Get report by ID
    public Optional<ClassReport> getReportById(Long id) {
        return classReportRepository.findById(id);
    }

    // Delete a report
    public boolean deleteReport(Long id) {
        Optional<ClassReport> optionalReport = classReportRepository.findById(id);
        if (optionalReport.isPresent()) {
            ClassReport report = optionalReport.get();

            // Delete file from local storage
            try {
                String fileUrl = report.getFileUrl();
                if (fileUrl != null && fileUrl.startsWith("/api/files/class-reports/")) {
                    String filename = fileUrl.replace("/api/files/class-reports/", "");
                    fileStorageService.deleteFile("class-reports", filename);
                }
            } catch (Exception e) {
                System.err.println("Error deleting file from local storage: " + e.getMessage());
            }

            // Delete from database
            classReportRepository.deleteById(id);
            return true;
        }
        return false;
    }
}
