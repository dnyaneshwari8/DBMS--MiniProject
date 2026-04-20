package com.example.MovieBookingSystem.controller;

import com.example.MovieBookingSystem.model.Theater;
import com.example.MovieBookingSystem.service.TheaterService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.access.prepost.PreAuthorize;

import java.util.List;

@RestController
@RequestMapping("/api/theaters")
@CrossOrigin(origins = "*")
public class TheaterController {

    @Autowired
    private TheaterService theaterService;

    // ✅ OWNER can create theater
    @PreAuthorize("hasRole('OWNER')")
    @PostMapping
    public Theater createTheater(@RequestBody Theater theater) {
        return theaterService.createTheater(theater);
    }

    // ✅ Everyone can view theaters
    @GetMapping
    public List<Theater> getAllTheaters() {
        return theaterService.getAllTheaters();
    }

    // ✅ Everyone can view theater by id
    @GetMapping("/{id}")
    public Theater getTheaterById(@PathVariable Integer id) {
        return theaterService.getTheaterById(id);
    }

    // ✅ OWNER can delete theater
    @PreAuthorize("hasRole('OWNER')")
    @DeleteMapping("/{id}")
    public String deleteTheater(@PathVariable Integer id) {
        theaterService.deleteTheater(id);
        return "Theater deleted successfully";
    }
}