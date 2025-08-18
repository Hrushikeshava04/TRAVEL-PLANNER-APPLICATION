package com.demo.controller;

import com.demo.dto.PlaceResponse;
import com.demo.service.RecommendationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/recommendations")
@CrossOrigin(origins = "http://localhost:3000")

public class RecommendationController {

    @Autowired
    private RecommendationService recommendationService;

    @GetMapping
    public ResponseEntity<PlaceResponse> getRecommendations(
            @RequestParam String lat,
            @RequestParam String lon,
            @RequestParam String query // e.g., "restaurant", "museum"
    ) {
        PlaceResponse result = recommendationService.getRecommendations(lat, lon, query);
        return ResponseEntity.ok(result);
    }
}
