package com.example.MovieBookingSystem.repository;

import com.example.MovieBookingSystem.model.Screen;

import org.springframework.data.jpa.repository.JpaRepository;

public interface ScreenRepository extends JpaRepository<Screen, Integer> {
}