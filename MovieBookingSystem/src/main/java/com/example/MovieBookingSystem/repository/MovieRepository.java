package com.example.MovieBookingSystem.repository;

import com.example.MovieBookingSystem.model.Movie;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MovieRepository extends JpaRepository<Movie, Integer> {
    // You can add custom queries here if needed
}