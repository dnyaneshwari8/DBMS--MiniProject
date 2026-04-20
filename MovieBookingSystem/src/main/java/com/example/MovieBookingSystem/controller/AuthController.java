package com.example.MovieBookingSystem.controller;

import com.example.MovieBookingSystem.dto.LoginRequestDto;
import com.example.MovieBookingSystem.dto.LoginResponseDto;
import com.example.MovieBookingSystem.dto.UserRegistrationDto;
import com.example.MovieBookingSystem.model.User;
import com.example.MovieBookingSystem.service.AuthService;
import com.example.MovieBookingSystem.service.UserService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private UserService userService;

    @Autowired
    private AuthService authService;

    // ✅ REGISTER API
    @PostMapping("/register")
    public User register(@RequestBody UserRegistrationDto dto) {
        return userService.registerUser(dto);
    }

    // ✅ LOGIN API
    @PostMapping("/login")
    public LoginResponseDto login(@RequestBody LoginRequestDto dto) {
        return authService.login(dto);
    }

    // ✅ TEST API
    @GetMapping("/hello")
    public String hello() {
        return "MovieBookingSystem Backend Running!";
    }
}