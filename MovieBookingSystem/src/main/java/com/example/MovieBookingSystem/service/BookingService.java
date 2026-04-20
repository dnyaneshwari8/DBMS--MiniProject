package com.example.MovieBookingSystem.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.MovieBookingSystem.model.Booking;
import com.example.MovieBookingSystem.repository.BookingRepository;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    // 🎟 BOOK TICKET
    public Booking bookTicket(Booking booking) {
        booking.setStatus("BOOKED");
        booking.setBookingTime(LocalDateTime.now());

        return bookingRepository.save(booking);
    }

    // ❌ CANCEL TICKET
    public Booking cancelTicket(Integer id) {

        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Booking not found"));

        booking.setStatus("CANCELLED");

        return bookingRepository.save(booking);
    }

    // 👤 GET USER BOOKINGS (NO TOKEN VERSION)
    public List<Booking> getUserBookings(Integer userId) {
        return bookingRepository.findByUserId(userId);
    }
}