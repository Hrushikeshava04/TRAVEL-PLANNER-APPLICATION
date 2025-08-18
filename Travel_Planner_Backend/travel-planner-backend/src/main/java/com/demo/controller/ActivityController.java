package com.demo.controller;

import java.security.Principal;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.demo.dto.ActivityDTO;
import com.demo.model.Activity;
import com.demo.model.Trip;
import com.demo.repository.TripRepository;
import com.demo.repository.UserRepository;
import com.demo.service.ActivityService;

@RestController
@RequestMapping("/api/activities")
@CrossOrigin(origins = "http://localhost:3000")

public class ActivityController {

    @Autowired
    private ActivityService activityService;

    @Autowired
    private TripRepository tripRepository;

    @Autowired
    private UserRepository userRepository;

    private Trip validateOwnership(Long tripId, String username) {
        Trip trip = tripRepository.findById(tripId)
                .orElseThrow(() -> new RuntimeException("Trip not found"));

        if (!trip.getUser().getUsername().equals(username)) {
            throw new RuntimeException("Unauthorized: Trip does not belong to user");
        }

        return trip;
    }

    @PostMapping("/{tripId}")
    public ResponseEntity<ActivityDTO> addActivity(
            @PathVariable Long tripId,
            @RequestBody ActivityDTO dto,
            Principal principal) {

        Trip trip = validateOwnership(tripId, principal.getName());
        return ResponseEntity.ok(activityService.addActivity(dto, trip));
    }

    @GetMapping("/{tripId}")
    public ResponseEntity<List<ActivityDTO>> getActivitiesByTrip(
            @PathVariable Long tripId,
            Principal principal) {

        Trip trip = validateOwnership(tripId, principal.getName());
        return ResponseEntity.ok(activityService.getActivitiesByTrip(trip));
    }

    @GetMapping("/trip/{tripId}")
    public ResponseEntity<List<Activity>> getActivitiesByTripId(@PathVariable Long tripId) {
        List<Activity> activities = activityService.getActivitiesByTripId(tripId);
        return ResponseEntity.ok(activities);
    }

    
    @PutMapping("/{tripId}/{activityId}")
    public ResponseEntity<ActivityDTO> updateActivity(
            @PathVariable Long tripId,
            @PathVariable Long activityId,
            @RequestBody ActivityDTO dto,
            Principal principal) {

        Trip trip = validateOwnership(tripId, principal.getName());
        return ResponseEntity.ok(activityService.updateActivity(activityId, dto, trip));
    }

    @DeleteMapping("/{tripId}/{activityId}")
    public ResponseEntity<Void> deleteActivity(
            @PathVariable Long tripId,
            @PathVariable Long activityId,
            Principal principal) {

        Trip trip = validateOwnership(tripId, principal.getName());
        activityService.deleteActivity(activityId, trip);
        return ResponseEntity.noContent().build();
    }
}
