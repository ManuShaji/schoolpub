package com.littleangels.service;

import com.littleangels.model.AdminUser;
import com.littleangels.model.PasswordResetToken;
import com.littleangels.repository.AdminUserRepository;
import com.littleangels.repository.PasswordResetTokenRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Optional;
import java.util.Random;

@Service
public class PasswordResetService {

    @Autowired
    private AdminUserRepository adminUserRepository;

    @Autowired
    private PasswordResetTokenRepository passwordResetTokenRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JavaMailSender mailSender;

    @Value("${admin.reset.email}")
    private String adminResetEmail;

    @Value("${password.reset.otp-expiration-minutes:10}")
    private long otpExpirationMinutes;

    @Value("${spring.mail.username}")
    private String mailFrom;

    public void sendResetOtp(String username) {
        Optional<AdminUser> adminUserOpt = adminUserRepository.findByUsername(username);
        if (adminUserOpt.isEmpty()) {
            throw new IllegalArgumentException("Admin user not found");
        }

        String otp = generateOtp();
        passwordResetTokenRepository.deleteByUsername(username);
        PasswordResetToken token = new PasswordResetToken(
                username,
                otp,
                LocalDateTime.now().plusMinutes(otpExpirationMinutes)
        );
        passwordResetTokenRepository.save(token);

        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(adminResetEmail);
        message.setFrom(mailFrom);
        message.setSubject("Little Angels Admin Password Reset OTP");
        message.setText("""
                Hello Admin,

                Use the following One Time Password (OTP) to reset your Little Angels dashboard credentials:

                OTP: %s

                This code expires in %d minutes. If you did not request a reset, please secure your account immediately.

                Regards,
                Little Angels High School
                """.formatted(otp, otpExpirationMinutes));

        mailSender.send(message);
    }

    public void resetPassword(String username, String otp, String newPassword) {
        PasswordResetToken token = passwordResetTokenRepository
                .findTopByUsernameAndOtpAndUsedFalseOrderByExpiresAtDesc(username, otp)
                .orElseThrow(() -> new IllegalArgumentException("Invalid OTP"));

        if (token.getExpiresAt().isBefore(LocalDateTime.now())) {
            throw new IllegalArgumentException("OTP has expired");
        }

        AdminUser adminUser = adminUserRepository.findByUsername(username)
                .orElseThrow(() -> new IllegalArgumentException("Admin user not found"));

        adminUser.setPassword(passwordEncoder.encode(newPassword));
        adminUserRepository.save(adminUser);

        token.setUsed(true);
        passwordResetTokenRepository.save(token);
    }

    private String generateOtp() {
        Random random = new Random();
        int value = 100000 + random.nextInt(900000);
        return String.valueOf(value);
    }
}

