package com.demo.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.demo.dto.ActivityDTO;
import com.demo.model.Activity;
import com.demo.model.Trip;
import com.demo.repository.ActivityRepository;
import com.demo.repository.TripRepository;

@Service
public class ActivityService {

    @Autowired
    private ActivityRepository activityRepository;

    @Autowired
    private TripRepository tripRepository;

    public ActivityDTO toDTO(Activity activity) {
        ActivityDTO dto = new ActivityDTO();
        dto.setId(activity.getId());
        dto.setTripId(activity.getTrip().getId());
        dto.setTitle(activity.getTitle());
        dto.setDescription(activity.getDescription());
        dto.setLocation(activity.getLocation());
        dto.setDate(activity.getDate());
        dto.setTime(activity.getTime());
        return dto;
    }

    public Activity fromDTO(ActivityDTO dto, Trip trip) {
        return Activity.builder()
                .id(dto.getId())
                .trip(trip)
                .title(dto.getTitle())
                .description(dto.getDescription())
                .location(dto.getLocation())
                .date(dto.getDate())
                .time(dto.getTime())
                .build();
    }

    public List<ActivityDTO> getActivitiesByTrip(Trip trip) {
        return activityRepository.findByTrip(trip)
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public ActivityDTO addActivity(ActivityDTO dto, Trip trip) {
        Activity activity = fromDTO(dto, trip);
        return toDTO(activityRepository.save(activity));
    }

    public ActivityDTO updateActivity(Long id, ActivityDTO dto, Trip trip) {
        Activity existing = activityRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Activity not found"));

        // Security: Ensure activity belongs to the given trip
        if (!existing.getTrip().getId().equals(trip.getId())) {
            throw new RuntimeException("Unauthorized to modify this activity.");
        }

        existing.setTitle(dto.getTitle());
        existing.setDescription(dto.getDescription());
        existing.setLocation(dto.getLocation());
        existing.setDate(dto.getDate());
        existing.setTime(dto.getTime());

        return toDTO(activityRepository.save(existing));
    }

    public void deleteActivity(Long id, Trip trip) {
        Activity activity = activityRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Activity not found"));

        if (!activity.getTrip().getId().equals(trip.getId())) {
            throw new RuntimeException("Unauthorized to delete this activity.");
        }

        activityRepository.delete(activity);
    }
    public List<Activity> getActivitiesByTripId(Long tripId) {
        return activityRepository.findByTripId(tripId);
    }

}
