package com.demo.dto;

import lombok.*;

import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class FlightSearchRequestDTO {
    private String fromAirport;
    private String toAirport;
    private LocalDate departureDate;
    private int numberOfPassengers;
}
