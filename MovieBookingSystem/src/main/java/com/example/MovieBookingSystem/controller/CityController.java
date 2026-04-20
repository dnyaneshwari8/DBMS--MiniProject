package com.example.MovieBookingSystem.controller;

import com.example.MovieBookingSystem.model.City;
import com.example.MovieBookingSystem.service.CityService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cities")
@CrossOrigin("*")
public class CityController {

    @Autowired
    private CityService cityService;

    @PostMapping
    public City createCity(@RequestBody City city) {
        return cityService.createCity(city);
    }

    @GetMapping
    public List<City> getAllCities() {
        return cityService.getAllCities();
    }

    @GetMapping("/{id}")
    public City getCityById(@PathVariable Integer id) {
        return cityService.getCityById(id);
    }

    @DeleteMapping("/{id}")
    public String deleteCity(@PathVariable Integer id) {
        cityService.deleteCity(id);
        return "City deleted successfully";
    }
}