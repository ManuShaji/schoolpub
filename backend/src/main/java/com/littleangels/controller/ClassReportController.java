package com.littleangels.controller;

import com.littleangels.model.ClassReport;
import com.littleangels.service.ClassReportService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/class-reports")
public class ClassReportController {

    @Autowired
    private ClassReportService classReportService;

    // Public: Get reports by class and academic year
    @GetMapping
    public ResponseEntity<List<ClassReport>> getReports(
            @RequestParam(required = false) String studentClass,
            @RequestParam(required = false) String section,
            @RequestParam(required = false) String academicYear) {

        if (academicYear != null && studentClass != null && section != null) {
            return ResponseEntity
                    .ok(classReportService.getReportsByClassAndSection(studentClass, section, academicYear));
        } else if (academicYear != null && studentClass != null) {
            return ResponseEntity.ok(classReportService.getReportsByClass(studentClass, academicYear));
        } else if (academicYear != null) {
            return ResponseEntity.ok(classReportService.getReportsByYear(academicYear));
        } else {
            return ResponseEntity.ok(classReportService.getLatestReports());
        }
    }

    // Public: Get report by ID
    @GetMapping("/{id}")
    public ResponseEntity<ClassReport> getReportById(@PathVariable Long id) {
        return classReportService.getReportById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @Autowired
    private com.littleangels.service.CsvMarksService csvMarksService;

    // Public: Search marks in CSV
    @GetMapping("/search-marks")
    public ResponseEntity<?> searchMarks(
            @RequestParam String studentClass,
            @RequestParam(required = false) String searchTerm,
            @RequestParam(required = false) String rollNo) {

        try {
            // Find the Marks CSV for this class - get latest one
            java.util.List<ClassReport> csvReports = classReportService.getReportsByClass(studentClass, "2024-2025")
                    .stream()
                    .filter(r -> "Marks CSV".equals(r.getCategory()))
                    .toList();

            if (csvReports.isEmpty()) {
                return ResponseEntity.ok(Map.of("message", "No marks CSV uploaded for this class", "results",
                        java.util.List.of(), "count", 0));
            }

            String csvUrl = csvReports.get(0).getFileUrl();
            Map<String, Object> results = csvMarksService.searchMarks(csvUrl, searchTerm, rollNo);
            return ResponseEntity.ok(results);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", "Error searching marks: " + e.getMessage()));
        }
    }

    // Admin: Upload file (PDF or CSV) with category
    @PostMapping("/upload")
    public ResponseEntity<?> uploadReport(
            @RequestParam("file") MultipartFile file,
            @RequestParam("studentClass") String studentClass,
            @RequestParam(value = "section", required = false) String section,
            @RequestParam("category") String category,
            @RequestParam(value = "examType", required = false) String examType,
            @RequestParam("academicYear") String academicYear,
            @RequestParam(value = "title", required = false) String title) {

        try {
            ClassReport report = classReportService.uploadReport(file, studentClass, section, category,
                    examType, academicYear, title);
            return ResponseEntity.ok(report);
        } catch (IOException e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", "Failed to upload file: " + e.getMessage()));
        }
    }

    // Admin: Delete report
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteReport(@PathVariable Long id) {
        boolean deleted = classReportService.deleteReport(id);
        if (deleted) {
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }
}
