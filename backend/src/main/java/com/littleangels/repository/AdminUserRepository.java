package com.littleangels.repository;

import com.littleangels.model.AdminUser;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface AdminUserRepository extends JpaRepository<AdminUser, Long> {
    
    // Find admin user by username
    Optional<AdminUser> findByUsername(String username);
    
    // Check if username exists
    boolean existsByUsername(String username);
} 