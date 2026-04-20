package com.example.MovieBookingSystem.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.MovieBookingSystem.model.Seat;
import com.example.MovieBookingSystem.repository.SeatRepository;

@Service
public class SeatService {

    @Autowired
    private SeatRepository seatRepository;

    // get seats
    public List<Seat> getSeatsByScreen(Integer screenId) {
        return seatRepository.findByScreenId(screenId);
    }

    // get single seat
    public Seat getSeatById(Integer seatId) {
        return seatRepository.findById(seatId)
                .orElseThrow(() -> new RuntimeException("Seat not found"));
    }

    // update seat status
    public Seat updateStatus(Integer seatId, String status) {
        Seat seat = getSeatById(seatId);
        seat.setStatus(status);
        return seatRepository.save(seat);
    }
}