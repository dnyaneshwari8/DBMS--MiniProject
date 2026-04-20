package com.example.MovieBookingSystem.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.example.MovieBookingSystem.dto.LoginRequestDto;
import com.example.MovieBookingSystem.dto.LoginResponseDto;
import com.example.MovieBookingSystem.model.User;
import com.example.MovieBookingSystem.repository.UserRepository;
import com.example.MovieBookingSystem.security.JwtUtil;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private BCryptPasswordEncoder passwordEncoder;

    public LoginResponseDto login(LoginRequestDto dto) {
        // Fetch user by email
        User user = userRepository.findByEmail(dto.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid email or password"));

        // Check password
        if (!passwordEncoder.matches(dto.getPassword(), user.getPassword())) {
            throw new RuntimeException("Invalid email or password");
        }

        // Generate JWT token
        String token = jwtUtil.generateToken(
            user.getEmail(),
            user.getRole().getName()
        );
        // Build and return response manually
        LoginResponseDto response = new LoginResponseDto();
        response.setToken(token);
        response.setUserId(user.getId());
        response.setEmail(user.getEmail());
        response.setName(user.getName());
        response.setRole(user.getRole() != null ? user.getRole().getName() : "USER");

        return response;
    }
}