package com.demo.controller;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.json.JSONArray;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestTemplate;

import com.demo.dto.TrendingPlaceDTO;
import com.fasterxml.jackson.databind.JsonNode;

@RestController
@RequestMapping("/api/places")
@CrossOrigin(origins = "http://localhost:3000")
public class TrendingPlacesController {

    @Value("${foursquare.api.key}")
    private String foursquareApiKey;

    private final RestTemplate restTemplate = new RestTemplate();

    @GetMapping("/trending")
    public ResponseEntity<?> getTrendingPlaces(@RequestParam String city) {
        String url = "https://api.foursquare.com/v3/places/search?near=" + city + "&sort=POPULARITY&limit=12";

        HttpHeaders headers = new HttpHeaders();
        headers.set("Authorization", foursquareApiKey);
        headers.set("Accept", "application/json");

        HttpEntity<String> entity = new HttpEntity<>(headers);

        try {
            ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.GET, entity, String.class);
            JSONObject json = new JSONObject(response.getBody());
            JSONArray results = json.getJSONArray("results");

            List<TrendingPlaceDTO> placesWithPhotos = new ArrayList<>();

            for (int i = 0; i < results.length(); i++) {
                JSONObject place = results.getJSONObject(i);
                String fsqId = place.getString("fsq_id");
                String name = place.getString("name");

                String address = place.has("location") && place.getJSONObject("location").has("formatted_address")
                        ? place.getJSONObject("location").getString("formatted_address")
                        : "Unknown";

                // Fetch image URL
                String imageUrl = fetchFirstImage(fsqId);
                placesWithPhotos.add(new TrendingPlaceDTO(name, address, imageUrl, fsqId)); // ✅ updated constructor
            }

            return ResponseEntity.ok(placesWithPhotos);

        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error fetching trending places: " + e.getMessage());
        }
    }

    private String fetchFirstImage(String fsqId) {
        String url = "https://api.foursquare.com/v3/places/" + fsqId + "/photos";

        HttpHeaders headers = new HttpHeaders();
        headers.set("Authorization", foursquareApiKey);
        headers.set("Accept", "application/json");

        HttpEntity<String> entity = new HttpEntity<>(headers);

        try {
            ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.GET, entity, String.class);
            JSONArray photos = new JSONArray(response.getBody());

            if (photos.length() > 0) {
                JSONObject photo = photos.getJSONObject(0);
                String prefix = photo.getString("prefix");
                String suffix = photo.getString("suffix");
                return prefix + "original" + suffix;
            }
        } catch (Exception ignored) {}

        // Fallback image URL
        return "https://via.placeholder.com/400x300?text=No+Image";
    }
    @GetMapping("/nearby")
    public ResponseEntity<String> getTrendingByLocation(@RequestParam double lat, @RequestParam double lon) {
        String url = "https://api.foursquare.com/v3/places/search?ll=" + lat + "," + lon + "&sort=POPULARITY&limit=12";

        HttpHeaders headers = new HttpHeaders();
        headers.set("Authorization", foursquareApiKey);
        headers.set("Accept", "application/json");

        HttpEntity<String> entity = new HttpEntity<>(headers);

        try {
            ResponseEntity<String> response = restTemplate.exchange(
                url, HttpMethod.GET, entity, String.class
            );
            return ResponseEntity.ok(response.getBody());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                                 .body("Error fetching nearby places: " + e.getMessage());
        }
    }
    
    @GetMapping("/details/{fsqId}")
    public ResponseEntity<Map<String, Object>> getPlaceDetails(@PathVariable String fsqId) {
        String url = "https://api.foursquare.com/v3/places/" + fsqId;
        HttpHeaders headers = new HttpHeaders();
        headers.set("Authorization", foursquareApiKey); // ✅ Use the correct key
        headers.set("Accept", "application/json");

        HttpEntity<String> entity = new HttpEntity<>(headers);

        try {
            ResponseEntity<JsonNode> response = restTemplate.exchange(url, HttpMethod.GET, entity, JsonNode.class);
            JsonNode root = response.getBody();

            if (root == null) return ResponseEntity.status(500).body(Map.of("error", "No data found"));

            Map<String, Object> result = new HashMap<>();
            result.put("name", root.path("name").asText("No name available"));
            result.put("address", root.path("location").path("formatted_address").asText("No address available"));
            String name = root.path("name").asText("No name available");
            if (root.has("description") && !root.get("description").asText().isBlank()) {
                result.put("description", root.get("description").asText());
            }




            List<String> categories = new ArrayList<>();
            if (root.has("categories")) {
                for (JsonNode cat : root.get("categories")) {
                    categories.add(cat.path("name").asText());
                }
            }
            result.put("categories", categories);

            // Fetch photos
            String photoUrl = "https://api.foursquare.com/v3/places/" + fsqId + "/photos";
            ResponseEntity<JsonNode> photoResponse = restTemplate.exchange(photoUrl, HttpMethod.GET, entity, JsonNode.class);
            JsonNode photos = photoResponse.getBody();

            List<String> photoList = new ArrayList<>();
            if (photos != null && photos.isArray()) {
                for (JsonNode photo : photos) {
                    String prefix = photo.path("prefix").asText();
                    String suffix = photo.path("suffix").asText();
                    if (!prefix.isEmpty() && !suffix.isEmpty()) {
                        photoList.add(prefix + "original" + suffix);
                    }
                }
            }

            result.put("image", photoList.isEmpty() ? "https://via.placeholder.com/600x400?text=No+Image+Available" : photoList.get(0));
            result.put("photos", photoList);

            return ResponseEntity.ok(result);

        } catch (Exception e) {
            e.printStackTrace(); // ✅ Helps debug the real cause
            return ResponseEntity.status(500).body(Map.of("error", "Failed to fetch place details"));
        }
    }

   

}
