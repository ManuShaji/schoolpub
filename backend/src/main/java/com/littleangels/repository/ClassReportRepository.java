package com.littleangels.repository;

import com.littleangels.model.ClassReport;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ClassReportRepository extends JpaRepository<ClassReport, Long> {

    // Find all reports for a specific class and academic year
    List<ClassReport> findByStudentClassAndAcademicYearOrderByUploadedAtDesc(String studentClass, String academicYear);

    // Find reports by class, section, and academic year
    List<ClassReport> findByStudentClassAndSectionAndAcademicYearOrderByUploadedAtDesc(
            String studentClass, String section, String academicYear);

    // Find all reports for a specific academic year
    List<ClassReport> findByAcademicYearOrderByStudentClassAscSectionAsc(String academicYear);

    // Find latest reports (for any class)
    List<ClassReport> findTop10ByOrderByUploadedAtDesc();

    // Find by class and category
    List<ClassReport> findByStudentClassAndCategoryOrderByUploadedAtDesc(String studentClass, String category);

    // Find by class, section and category
    List<ClassReport> findByStudentClassAndSectionAndCategoryOrderByUploadedAtDesc(
            String studentClass, String section, String category);
}
