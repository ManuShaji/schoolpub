package com.littleangels.service;

import com.littleangels.model.Result;
import com.littleangels.repository.ResultRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ResultService {

    @Autowired
    private ResultRepository resultRepository;

    // Search results by student ID
    public List<Result> searchByStudentId(String studentId) {
        return resultRepository.findByStudentIdOrderByAcademicYearDescExamTypeDesc(studentId);
    }

    // Search results by student ID and academic year
    public List<Result> searchByStudentIdAndYear(String studentId, String academicYear) {
        return resultRepository.findByStudentIdAndAcademicYearOrderByExamTypeDesc(studentId, academicYear);
    }

    // Get all results for a class and academic year
    public List<Result> getResultsByClass(String studentClass, String academicYear) {
        return resultRepository.findByStudentClassAndAcademicYearOrderByStudentNameAscSubjectAsc(studentClass,
                academicYear);
    }

    // Get all results for a class, section, and academic year
    public List<Result> getResultsByClassAndSection(String studentClass, String section, String academicYear) {
        return resultRepository.findByStudentClassAndSectionAndAcademicYearOrderByStudentNameAscSubjectAsc(
                studentClass, section, academicYear);
    }

    // Create a single result
    public Result createResult(Result result) {
        // Calculate grade if not provided
        if (result.getGrade() == null || result.getGrade().isEmpty()) {
            result.setGrade(calculateGrade(result.getMarksObtained(), result.getTotalMarks()));
        }
        return resultRepository.save(result);
    }

    // Create multiple results (bulk upload)
    public List<Result> createResults(List<Result> results) {
        results.forEach(result -> {
            if (result.getGrade() == null || result.getGrade().isEmpty()) {
                result.setGrade(calculateGrade(result.getMarksObtained(), result.getTotalMarks()));
            }
        });
        return resultRepository.saveAll(results);
    }

    // Update a result
    public Result updateResult(Long id, Result resultDetails) {
        Optional<Result> optionalResult = resultRepository.findById(id);
        if (optionalResult.isPresent()) {
            Result result = optionalResult.get();
            result.setStudentId(resultDetails.getStudentId());
            result.setStudentName(resultDetails.getStudentName());
            result.setStudentClass(resultDetails.getStudentClass());
            result.setSection(resultDetails.getSection());
            result.setSubject(resultDetails.getSubject());
            result.setMarksObtained(resultDetails.getMarksObtained());
            result.setTotalMarks(resultDetails.getTotalMarks());
            result.setGrade(calculateGrade(resultDetails.getMarksObtained(), resultDetails.getTotalMarks()));
            result.setExamType(resultDetails.getExamType());
            result.setAcademicYear(resultDetails.getAcademicYear());
            result.setRemarks(resultDetails.getRemarks());
            return resultRepository.save(result);
        }
        return null;
    }

    // Delete a result
    public boolean deleteResult(Long id) {
        if (resultRepository.existsById(id)) {
            resultRepository.deleteById(id);
            return true;
        }
        return false;
    }

    // Get all academic years
    public List<String> getAcademicYears() {
        return resultRepository.findDistinctAcademicYears();
    }

    // Get all exam types
    public List<String> getExamTypes() {
        return resultRepository.findDistinctExamTypes();
    }

    // Calculate grade based on percentage
    private String calculateGrade(Double marksObtained, Double totalMarks) {
        if (marksObtained == null || totalMarks == null || totalMarks == 0) {
            return "N/A";
        }

        double percentage = (marksObtained / totalMarks) * 100;

        if (percentage >= 90)
            return "A+";
        if (percentage >= 80)
            return "A";
        if (percentage >= 70)
            return "B+";
        if (percentage >= 60)
            return "B";
        if (percentage >= 50)
            return "C+";
        if (percentage >= 40)
            return "C";
        if (percentage >= 33)
            return "D";
        return "F";
    }
}
