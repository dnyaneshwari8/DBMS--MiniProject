package com.example.MovieBookingSystem.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "seats")
public class Seat {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;

    private String seatNumber;   // A1, A2, B1 etc

    private String seatType;     // NORMAL, PREMIUM

    private Integer screenId;

    private String status = "AVAILABLE"; // AVAILABLE, BOOKED

    public Seat() {}

    public Seat(Integer id, String seatNumber, String seatType, Integer screenId, String status) {
        this.id = id;
        this.seatNumber = seatNumber;
        this.seatType = seatType;
        this.screenId = screenId;
        this.status = status;
    }

    public Integer getId() { return id; }
    public void setId(Integer id) { this.id = id; }

    public String getSeatNumber() { return seatNumber; }
    public void setSeatNumber(String seatNumber) { this.seatNumber = seatNumber; }

    public String getSeatType() { return seatType; }
    public void setSeatType(String seatType) { this.seatType = seatType; }

    public Integer getScreenId() { return screenId; }
    public void setScreenId(Integer screenId) { this.screenId = screenId; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}