package com.littleangels.repository;

import com.littleangels.model.Result;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface ResultRepository extends JpaRepository<Result, Long> {

    // Find all results for a specific student ID
    List<Result> findByStudentIdOrderByAcademicYearDescExamTypeDesc(String studentId);

    // Find results by student ID and academic year
    List<Result> findByStudentIdAndAcademicYearOrderByExamTypeDesc(String studentId, String academicYear);

    // Find results by class and academic year
    List<Result> findByStudentClassAndAcademicYearOrderByStudentNameAscSubjectAsc(String studentClass,
            String academicYear);

    // Find results by class, section, and academic year
    List<Result> findByStudentClassAndSectionAndAcademicYearOrderByStudentNameAscSubjectAsc(
            String studentClass, String section, String academicYear);

    // Get all unique academic years
    @Query("SELECT DISTINCT r.academicYear FROM Result r ORDER BY r.academicYear DESC")
    List<String> findDistinctAcademicYears();

    // Get all unique exam types
    @Query("SELECT DISTINCT r.examType FROM Result r ORDER BY r.examType")
    List<String> findDistinctExamTypes();
}
