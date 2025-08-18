package com.demo.repository;

import com.demo.model.Activity;
import com.demo.model.Trip;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ActivityRepository extends JpaRepository<Activity, Long> {
    List<Activity> findByTrip(Trip trip);
    List<Activity> findByTripId(Long tripId);

}
