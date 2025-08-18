package com.demo.service;

import com.demo.dto.HotelDTO;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
public class HotelService {

    @Value("${amadeus.client.id}")
    private String clientId;

    @Value("${amadeus.client.secret}")
    private String clientSecret;

    private final RestTemplate restTemplate = new RestTemplate();
    private final ObjectMapper objectMapper = new ObjectMapper();
    private String accessToken;

    private void authenticate() {
        String authUrl = "https://test.api.amadeus.com/v1/security/oauth2/token";

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_FORM_URLENCODED);

        String body = "grant_type=client_credentials" +
                "&client_id=" + clientId +
                "&client_secret=" + clientSecret;

        HttpEntity<String> entity = new HttpEntity<>(body, headers);
        Map<String, Object> response = restTemplate.postForObject(authUrl, entity, Map.class);

        accessToken = (String) response.get("access_token");
    }

    public List<HotelDTO> searchHotelsByCity(String cityCode) {
        if (accessToken == null) {
            authenticate();
        }

        String url = "https://test.api.amadeus.com/v1/reference-data/locations/hotels/by-city?cityCode=" + cityCode;

        HttpHeaders headers = new HttpHeaders();
        headers.setBearerAuth(accessToken);

        HttpEntity<Void> entity = new HttpEntity<>(headers);

        ResponseEntity<String> response = restTemplate.exchange(url, HttpMethod.GET, entity, String.class);

        try {
            JsonNode root = objectMapper.readTree(response.getBody());
            JsonNode data = root.get("data");

            List<HotelDTO> hotels = new ArrayList<>();
            if (data != null && data.isArray()) {
                for (JsonNode node : data) {
                    HotelDTO dto = new HotelDTO();

                    dto.setChainCode(node.path("chainCode").asText());
                    dto.setIataCode(node.path("iataCode").asText());
                    dto.setDupeId(node.path("dupeId").asLong());
                    dto.setName(node.path("name").asText());
                    dto.setHotelId(node.path("hotelId").asText());

                    JsonNode geoCode = node.path("geoCode");
                    dto.setLatitude(geoCode.path("latitude").asDouble());
                    dto.setLongitude(geoCode.path("longitude").asDouble());

                    JsonNode address = node.path("address");
                    dto.setCountryCode(address.path("countryCode").asText());

                    dto.setLastUpdate(node.path("lastUpdate").asText());

                    boolean isSponsored = node.path("retailing").path("sponsorship").path("isSponsored").asBoolean(false);
                    dto.setSponsored(isSponsored);

                    hotels.add(dto);
                }
            }

            return hotels;
        } catch (Exception e) {
            e.printStackTrace();
            return new ArrayList<>();
        }
    }
}
