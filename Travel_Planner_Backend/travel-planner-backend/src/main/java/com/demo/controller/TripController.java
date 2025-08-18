package com.demo.controller;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.demo.dto.TripRequestDto;
import com.demo.dto.TripResponseDto;
import com.demo.model.Trip;
import com.demo.model.User;
import com.demo.repository.UserRepository;
import com.demo.service.SharedTripService;
import com.demo.service.TripService;

@RestController
@RequestMapping("/api/trips")
@CrossOrigin(origins = "http://localhost:3000")
public class TripController {

    @Autowired
    private TripService tripService;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private SharedTripService sharedTripService;

    private User getAuthenticatedUser(Authentication authentication) {
        String username = authentication.getName();
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    // ✅ Convert Trip to TripResponseDto (fixed: use direct trip.isShared())
    private TripResponseDto convertToDto(Trip trip) {
        TripResponseDto dto = new TripResponseDto();
        dto.setId(trip.getId());
        dto.setTitle(trip.getTitle());
        dto.setDestination(trip.getDestination());
        dto.setStartDate(trip.getStartDate());
        dto.setEndDate(trip.getEndDate());
        dto.setNotes(trip.getNotes());
        dto.setUsername(trip.getUser().getUsername());
        dto.setShared(trip.isShared()); // Direct value from Trip entity

        return dto;
    }

    // ✅ Convert TripRequestDto to Trip
    private Trip convertToEntity(TripRequestDto requestDto, User user) {
        Trip trip = new Trip();
        trip.setTitle(requestDto.getTitle());
        trip.setDestination(requestDto.getDestination());
        trip.setStartDate(requestDto.getStartDate());
        trip.setEndDate(requestDto.getEndDate());
        trip.setNotes(requestDto.getNotes());
        trip.setUser(user);

        return trip;
    }

    // ✅ Create a new trip
    @PostMapping
    public ResponseEntity<TripResponseDto> createTrip(@RequestBody TripRequestDto requestDto, Authentication authentication) {
        User user = getAuthenticatedUser(authentication);
        Trip trip = convertToEntity(requestDto, user);
        Trip savedTrip = tripService.createTrip(trip);
        return ResponseEntity.ok(convertToDto(savedTrip));
    }

    // ✅ Get all non-shared trips for the authenticated user (My Trips)
    @GetMapping
    public ResponseEntity<List<TripResponseDto>> getTrips(Authentication authentication) {
        User user = getAuthenticatedUser(authentication);
        List<Trip> ownedTrips = tripService.getNonSharedTripsByUser(user); // only unshared trips

        List<TripResponseDto> responseDtos = ownedTrips.stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());

        return ResponseEntity.ok(responseDtos);
    }

    // ✅ Delete a trip by ID
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteTrip(@PathVariable Long id, Authentication authentication) {
        User user = getAuthenticatedUser(authentication);
        Trip trip = tripService.getTripById(id)
                .orElseThrow(() -> new RuntimeException("Trip not found"));
        if (!trip.getUser().getId().equals(user.getId())) {
            return ResponseEntity.status(403).build(); // Forbidden
        }
        tripService.deleteTrip(id);
        return ResponseEntity.ok().build();
    }

    // ✅ Update an existing trip
    @PutMapping("/{id}")
    public ResponseEntity<TripResponseDto> updateTrip(
            @PathVariable Long id,
            @RequestBody TripRequestDto requestDto,
            Authentication authentication) {

        User user = getAuthenticatedUser(authentication);
        Trip existingTrip = tripService.getTripById(id)
                .orElseThrow(() -> new RuntimeException("Trip not found"));

        if (!existingTrip.getUser().getId().equals(user.getId())) {
            return ResponseEntity.status(403).build(); // Forbidden
        }

        Trip updatedTrip = tripService.updateTrip(existingTrip, requestDto);
        return ResponseEntity.ok(convertToDto(updatedTrip));
    }
    
    @GetMapping("/{tripId}")
    public ResponseEntity<TripResponseDto> getTripById(@PathVariable Long tripId, Authentication authentication) {
        User user = getAuthenticatedUser(authentication);
        Trip trip = tripService.getTripById(tripId)
                .orElseThrow(() -> new RuntimeException("Trip not found"));

        // Allow if user is owner or trip is shared with them
        if (!trip.getUser().getId().equals(user.getId()) &&
            !sharedTripService.isTripSharedWithUser(tripId, user)) {
            return ResponseEntity.status(403).build();
        }

        return ResponseEntity.ok(convertToDto(trip));
    }

}
