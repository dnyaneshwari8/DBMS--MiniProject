package com.example.MovieBookingSystem.controller;

import com.example.MovieBookingSystem.model.Screen;
import com.example.MovieBookingSystem.service.ScreenService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.access.prepost.PreAuthorize;

import java.util.List;

@RestController
@RequestMapping("/api/screens")
@CrossOrigin(origins = "*")
public class ScreenController {

    @Autowired
    private ScreenService screenService;

    // ✅ OWNER can create screen
    @PreAuthorize("hasRole('OWNER')")
    @PostMapping
    public Screen createScreen(@RequestBody Screen screen) {
        return screenService.createScreen(screen);
    }

    // ✅ Everyone can view screens
    @GetMapping
    public List<Screen> getAllScreens() {
        return screenService.getAllScreens();
    }

    // ✅ Everyone can view screen by ID
    @GetMapping("/{id}")
    public Screen getScreenById(@PathVariable Integer id) {
        return screenService.getScreenById(id);
    }

    // ✅ OWNER can delete screen
    @PreAuthorize("hasRole('OWNER')")
    @DeleteMapping("/{id}")
    public String deleteScreen(@PathVariable Integer id) {
        screenService.deleteScreen(id);
        return "Screen deleted successfully";
    }
}