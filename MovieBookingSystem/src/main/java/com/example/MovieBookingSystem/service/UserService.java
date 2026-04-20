package com.example.MovieBookingSystem.service;

import java.time.LocalDateTime;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import com.example.MovieBookingSystem.dto.UserRegistrationDto;
import com.example.MovieBookingSystem.model.Role;
import com.example.MovieBookingSystem.model.User;
import com.example.MovieBookingSystem.repository.RoleRepository;
import com.example.MovieBookingSystem.repository.UserRepository;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RoleRepository roleRepository;

    @Autowired
    private BCryptPasswordEncoder passwordEncoder;

    public User registerUser(UserRegistrationDto dto) {
        // Check if email already exists
        if (userRepository.findByEmail(dto.getEmail()).isPresent()) {
            throw new RuntimeException("Email already exists");
        }

        // Fetch Role object from DB
        Role role = roleRepository.findByName(dto.getRole())
                .orElseThrow(() -> new RuntimeException("Role not found"));

        // Create User object manually
        User user = new User();
        user.setName(dto.getName());
        user.setEmail(dto.getEmail());
        user.setPassword(passwordEncoder.encode(dto.getPassword()));
        user.setLocation(dto.getLocation());
        user.setPhone(dto.getPhone());
        user.setProfilePhoto(dto.getProfilePhoto());
        user.setRole(role);
        user.setCreatedAt(LocalDateTime.now());

        // Save and return user
        return userRepository.save(user);
    }
}