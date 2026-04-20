package com.example.MovieBookingSystem.model;

import jakarta.persistence.*;

@Entity
@Table(name = "screens")
public class Screen {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private String screenName;
    private Integer totalSeats;

    @ManyToOne
    @JoinColumn(name = "theater_id")
    private Theater theater;

    // Constructors
    public Screen() {}

    public Screen(Integer id, String screenName, Integer totalSeats, Theater theater) {
        this.id = id;
        this.screenName = screenName;
        this.totalSeats = totalSeats;
        this.theater = theater;
    }

    // Getters & Setters
    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getScreenName() {
        return screenName;
    }

    public void setScreenName(String screenName) {
        this.screenName = screenName;
    }

    public Integer getTotalSeats() {
        return totalSeats;
    }

    public void setTotalSeats(Integer totalSeats) {
        this.totalSeats = totalSeats;
    }

    public Theater getTheater() {
        return theater;
    }

    public void setTheater(Theater theater) {
        this.theater = theater;
    }
}