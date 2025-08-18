package com.demo.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "flight_bookings")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class FlightBooking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String userId; // Or a relation to User entity if you have one

    @Column(columnDefinition = "TEXT")
    private String bookingResponseJson; // Store full booking JSON response from Amadeus

    private LocalDateTime bookingTime;

    public FlightBooking(String userId, String bookingResponseJson, LocalDateTime bookingTime) {
        this.userId = userId;
        this.bookingResponseJson = bookingResponseJson;
        this.bookingTime = bookingTime;
    }

    // getters and setters ...
}