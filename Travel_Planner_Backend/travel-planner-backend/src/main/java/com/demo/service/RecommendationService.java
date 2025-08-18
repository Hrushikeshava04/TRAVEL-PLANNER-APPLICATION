package com.demo.service;

import com.demo.dto.PlaceResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class RecommendationService {

    @Value("${foursquare.api.key}")
    private String apiKey;

    private static final String BASE_URL = "https://api.foursquare.com/v3/places/search";

    public PlaceResponse getRecommendations(String lat, String lon, String query) {
        String url = BASE_URL + "?ll=" + lat + "," + lon + "&query=" + query + "&limit=10";

        RestTemplate restTemplate = new RestTemplate();

        HttpHeaders headers = new HttpHeaders();
        headers.set("Authorization", apiKey);
        headers.set("Accept", "application/json");

        HttpEntity<String> entity = new HttpEntity<>(headers);

        ResponseEntity<PlaceResponse> response = restTemplate.exchange(
                url,
                HttpMethod.GET,
                entity,
                PlaceResponse.class
        );

        return response.getBody();
    }
}
