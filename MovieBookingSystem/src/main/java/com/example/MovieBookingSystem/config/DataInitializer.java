package com.example.MovieBookingSystem.config;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.example.MovieBookingSystem.model.Role;
import com.example.MovieBookingSystem.repository.RoleRepository;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private RoleRepository roleRepository;

    @Override
    public void run(String... args) throws Exception {
        // Initialize default roles if they don't exist
        if (!roleRepository.findByName("USER").isPresent()) {
            roleRepository.save(new Role("USER"));
        }
        if (!roleRepository.findByName("ADMIN").isPresent()) {
            roleRepository.save(new Role("ADMIN"));
        }
        if (!roleRepository.findByName("OWNER").isPresent()) {
            roleRepository.save(new Role("OWNER"));
        }
        System.out.println("Default roles initialized successfully!");
    }
}
