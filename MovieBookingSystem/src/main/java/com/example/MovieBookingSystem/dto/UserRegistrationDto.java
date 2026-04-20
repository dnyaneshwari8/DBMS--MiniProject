package com.example.MovieBookingSystem.dto;

public class UserRegistrationDto {

    private String name;
    private String email;
    private String password;
    private String location;
    private String phone;
    private String profilePhoto;
    private String role;

    // Default constructor
    public UserRegistrationDto() {}

    // Parameterized constructor
    public UserRegistrationDto(String name, String email, String password, String location,
                               String phone, String profilePhoto, String role) {
        this.name = name;
        this.email = email;
        this.password = password;
        this.location = location;
        this.phone = phone;
        this.profilePhoto = profilePhoto;
        this.role = role;
    }

    // Getters and Setters
    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getProfilePhoto() {
        return profilePhoto;
    }

    public void setProfilePhoto(String profilePhoto) {
        this.profilePhoto = profilePhoto;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }
}