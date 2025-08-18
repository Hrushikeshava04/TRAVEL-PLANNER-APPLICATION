package com.demo.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.demo.dto.FlightOfferDto;
import com.demo.service.FlightSearchService;
import com.fasterxml.jackson.databind.JsonNode;

@RestController
@RequestMapping("/api/flights")
@CrossOrigin(origins = "http://localhost:3000")

public class FlightSearchController {

    private final FlightSearchService flightSearchService;

    public FlightSearchController(FlightSearchService flightSearchService) {
        this.flightSearchService = flightSearchService;
    }

    @GetMapping("/search")
    public ResponseEntity<List<FlightOfferDto>> searchFlights(
            @RequestParam String origin,
            @RequestParam String destination,
            @RequestParam String departureDate
    ) {
        JsonNode rawResponse = flightSearchService.searchFlights(origin, destination, departureDate);

        if (rawResponse == null) {
            return ResponseEntity.status(502).build(); // Bad Gateway / Amadeus issue
        }

        List<FlightOfferDto> cleaned = flightSearchService.parseFlightOffers(rawResponse);
        return ResponseEntity.ok(cleaned);
    }
}
