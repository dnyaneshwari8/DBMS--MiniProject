package com.example.MovieBookingSystem.controller;

import com.example.MovieBookingSystem.model.Show;
import com.example.MovieBookingSystem.service.ShowService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.security.access.prepost.PreAuthorize;

import java.util.List;

@RestController
@RequestMapping("/api/shows")
@CrossOrigin(origins = "*")
public class ShowController {

    @Autowired
    private ShowService showService;

    // ✅ OWNER can create show
    @PreAuthorize("hasRole('OWNER')")
    @PostMapping
    public Show createShow(@RequestBody Show show) {
        return showService.createShow(show);
    }

    // ✅ Everyone can view shows
    @GetMapping
    public List<Show> getAllShows() {
        return showService.getAllShows();
    }

    // ✅ Everyone can view show by id
    @GetMapping("/{id}")
    public Show getShowById(@PathVariable Integer id) {
        return showService.getShowById(id);
    }

    // ✅ OWNER can delete show
    @PreAuthorize("hasRole('OWNER')")
    @DeleteMapping("/{id}")
    public String deleteShow(@PathVariable Integer id) {
        showService.deleteShow(id);
        return "Show deleted successfully";
    }
}