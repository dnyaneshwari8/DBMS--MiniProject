package com.example.MovieBookingSystem.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.MovieBookingSystem.model.Seat;
import com.example.MovieBookingSystem.service.SeatService;

@RestController
@RequestMapping("/api/seats")
@CrossOrigin("*")
public class SeatController {

    @Autowired
    private SeatService seatService;

    // ✅ Get seats by screen
    @GetMapping("/screen/{screenId}")
    public List<Seat> getSeatsByScreen(@PathVariable Integer screenId) {
        return seatService.getSeatsByScreen(screenId);
    }

    // ✅ Get seat by id
    @GetMapping("/{seatId}")
    public Seat getSeatById(@PathVariable Integer seatId) {
        return seatService.getSeatById(seatId);
    }

    // ✅ Update seat status
    @PutMapping("/{seatId}/status")
    public Seat updateStatus(
            @PathVariable Integer seatId,
            @RequestParam String status
    ) {
        return seatService.updateStatus(seatId, status);
    }
}