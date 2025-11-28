package com.littleangels.controller;

import com.littleangels.model.Result;
import com.littleangels.service.ResultService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/results")
public class ResultController {

    @Autowired
    private ResultService resultService;

    // Public endpoint - search results by student ID
    @GetMapping("/search")
    public ResponseEntity<List<Result>> searchResults(
            @RequestParam String studentId,
            @RequestParam(required = false) String academicYear) {

        if (academicYear != null && !academicYear.isEmpty()) {
            return ResponseEntity.ok(resultService.searchByStudentIdAndYear(studentId, academicYear));
        }
        return ResponseEntity.ok(resultService.searchByStudentId(studentId));
    }

    // Get all academic years (public)
    @GetMapping("/academic-years")
    public ResponseEntity<List<String>> getAcademicYears() {
        return ResponseEntity.ok(resultService.getAcademicYears());
    }

    // Get all exam types (public)
    @GetMapping("/exam-types")
    public ResponseEntity<List<String>> getExamTypes() {
        return ResponseEntity.ok(resultService.getExamTypes());
    }

    // Admin: Create single result
    @PostMapping
    public ResponseEntity<Result> createResult(@Valid @RequestBody Result result) {
        Result createdResult = resultService.createResult(result);
        return ResponseEntity.ok(createdResult);
    }

    // Admin: Bulk create results
    @PostMapping("/bulk")
    public ResponseEntity<Map<String, Object>> bulkCreateResults(@RequestBody List<Result> results) {
        List<Result> createdResults = resultService.createResults(results);
        return ResponseEntity.ok(Map.of(
                "message", "Results uploaded successfully",
                "count", createdResults.size(),
                "results", createdResults));
    }

    // Admin: Update result
    @PutMapping("/{id}")
    public ResponseEntity<Result> updateResult(@PathVariable Long id, @Valid @RequestBody Result result) {
        Result updatedResult = resultService.updateResult(id, result);
        if (updatedResult != null) {
            return ResponseEntity.ok(updatedResult);
        }
        return ResponseEntity.notFound().build();
    }

    // Admin: Delete result
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteResult(@PathVariable Long id) {
        boolean deleted = resultService.deleteResult(id);
        if (deleted) {
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }

    // Admin: Get results by class
    @GetMapping("/class")
    public ResponseEntity<List<Result>> getResultsByClass(
            @RequestParam String studentClass,
            @RequestParam String academicYear,
            @RequestParam(required = false) String section) {

        if (section != null && !section.isEmpty()) {
            return ResponseEntity.ok(resultService.getResultsByClassAndSection(studentClass, section, academicYear));
        }
        return ResponseEntity.ok(resultService.getResultsByClass(studentClass, academicYear));
    }
}
