package com.demo.service;


import java.util.concurrent.Executors;
import java.util.concurrent.ScheduledExecutorService;
import java.util.concurrent.TimeUnit;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import com.demo.dto.AmadeusTokenResponse;

import jakarta.annotation.PostConstruct;

@Service
public class AmadeusAuthService {

    @Value("${amadeus.client.id}")
    private String clientId;

    @Value("${amadeus.client.secret}")
    private String clientSecret;

    @Value("${amadeus.token.url}")
    private String tokenUrl;

    private String accessToken;
    private ScheduledExecutorService scheduler = Executors.newScheduledThreadPool(1);

    private final RestTemplate restTemplate = new RestTemplate();

    public String getAccessToken() {
        return accessToken;
    }

    @PostConstruct
    public void init() {
        refreshToken(); // Get token on startup
    }

    public void refreshToken() {
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_FORM_URLENCODED);

        String body = "grant_type=client_credentials"
                + "&client_id=" + clientId
                + "&client_secret=" + clientSecret;

        HttpEntity<String> request = new HttpEntity<>(body, headers);

        try {
            ResponseEntity<AmadeusTokenResponse> response = restTemplate.exchange(
                    tokenUrl, HttpMethod.POST, request, AmadeusTokenResponse.class);

            if (response.getStatusCode().is2xxSuccessful()) {
                this.accessToken = response.getBody().getAccessToken();

                int expiresIn = response.getBody().getExpiresIn();
                System.out.println("✅ Token refreshed successfully!");

                // Schedule next refresh 1 minute before expiry
                scheduler.schedule(this::refreshToken, expiresIn - 60, TimeUnit.SECONDS);
            }
        } catch (Exception e) {
            System.err.println("❌ Failed to refresh token: " + e.getMessage());
        }
    }
}
