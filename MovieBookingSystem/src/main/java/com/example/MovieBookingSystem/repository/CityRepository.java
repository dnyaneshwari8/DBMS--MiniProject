package com.example.MovieBookingSystem.repository;

import com.example.MovieBookingSystem.model.City;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CityRepository extends JpaRepository<City, Integer> {
}