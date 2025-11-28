package com.littleangels.repository;

import com.littleangels.model.PasswordResetToken;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

public interface PasswordResetTokenRepository extends JpaRepository<PasswordResetToken, Long> {

    Optional<PasswordResetToken> findTopByUsernameAndOtpAndUsedFalseOrderByExpiresAtDesc(String username, String otp);

    @Transactional
    void deleteByUsername(String username);
}
