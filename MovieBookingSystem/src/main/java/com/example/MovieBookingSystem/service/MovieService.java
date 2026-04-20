package com.example.MovieBookingSystem.service;

import java.util.List;
import java.util.Optional;

import com.example.MovieBookingSystem.model.Movie;

public interface MovieService {
    List<Movie> getAllMovies();
    Optional<Movie> getMovieById(Integer id);
    Movie createMovie(Movie movie);
    Movie updateMovie(Integer id, Movie movie);
    void deleteMovie(Integer id);
}