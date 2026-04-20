package com.example.MovieBookingSystem.repository;

import com.example.MovieBookingSystem.model.Seat;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SeatRepository extends JpaRepository<Seat, Integer> {

    // ✅ THIS METHOD MUST EXIST
    List<Seat> findByScreenId(Integer screenId);
}