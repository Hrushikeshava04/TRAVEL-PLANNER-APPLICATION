package com.demo.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import com.demo.dto.FlightOfferDto;
import com.fasterxml.jackson.databind.JsonNode;

@Service
public class FlightSearchService {

    private final RestTemplate restTemplate = new RestTemplate();

    @Value("${amadeus.flight.search.url}")
    private String flightSearchUrl;

    private final AmadeusAuthService amadeusAuthService;

    public FlightSearchService(AmadeusAuthService amadeusAuthService) {
        this.amadeusAuthService = amadeusAuthService;
    }

    public JsonNode searchFlights(String origin, String destination, String departureDate) {
        String accessToken = amadeusAuthService.getAccessToken();

        HttpHeaders headers = new HttpHeaders();
        headers.setBearerAuth(accessToken);
        headers.setContentType(MediaType.APPLICATION_JSON);

        HttpEntity<Void> request = new HttpEntity<>(headers);

        String url = flightSearchUrl
                + "?originLocationCode=" + origin
                + "&destinationLocationCode=" + destination
                + "&departureDate=" + departureDate
                + "&adults=1&nonStop=false&max=5";

        try {
            ResponseEntity<JsonNode> response = restTemplate.exchange(
                    url,
                    HttpMethod.GET,
                    request,
                    JsonNode.class
            );

            return response.getBody();
        } catch (Exception e) {
            System.err.println("❌ Flight search failed: " + e.getMessage());
            return null;
        }
    }

    // ✅ NEW METHOD
    public List<FlightOfferDto> parseFlightOffers(JsonNode root) {
        List<FlightOfferDto> results = new ArrayList<>();

        JsonNode data = root.get("data");
        if (data != null && data.isArray()) {
            for (JsonNode offer : data) {
                try {
                    JsonNode itinerary = offer.get("itineraries").get(0);
                    JsonNode segment = itinerary.get("segments").get(0);

                    String departureTime = segment.get("departure").get("at").asText();
                    String arrivalTime = segment.get("arrival").get("at").asText();
                    String departureAirport = segment.get("departure").get("iataCode").asText();
                    String arrivalAirport = segment.get("arrival").get("iataCode").asText();
                    String duration = itinerary.get("duration").asText();
                    String travelClass = offer.get("travelerPricings").get(0)
                            .get("fareDetailsBySegment").get(0)
                            .get("cabin").asText();
                    String airline = segment.get("carrierCode").asText();
                    double price = offer.get("price").get("total").asDouble();
                    String currency = offer.get("price").get("currency").asText();

                    FlightOfferDto dto = new FlightOfferDto(
                            airline, departureAirport, arrivalAirport,
                            departureTime, arrivalTime, duration,
                            travelClass, price, currency
                    );

                    results.add(dto);
                } catch (Exception e) {
                    System.err.println("❌ Failed to parse one flight offer: " + e.getMessage());
                }
            }
        }

        return results;
    }
}
