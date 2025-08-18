package com.demo.service;

import java.io.IOException;
import java.io.InputStream;
import java.util.Map;

import org.springframework.stereotype.Service;

import com.demo.dto.SafetyAlertsResponse;
import com.demo.dto.TravelTipsResponse;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;

import jakarta.annotation.PostConstruct;

@Service
public class TravelInfoService {

    private Map<String, TravelTipsResponse> travelTipsMap;
    private Map<String, SafetyAlertsResponse> safetyAlertsMap;

    @PostConstruct
    public void init() throws IOException {
        ObjectMapper mapper = new ObjectMapper();

        try (InputStream tipsStream = getClass().getResourceAsStream("/travel-tips.json")) {
            travelTipsMap = mapper.readValue(tipsStream, new TypeReference<Map<String, TravelTipsResponse>>() {});
        }

        try (InputStream alertsStream = getClass().getResourceAsStream("/safety-alerts.json")) {
            safetyAlertsMap = mapper.readValue(alertsStream, new TypeReference<Map<String, SafetyAlertsResponse>>() {});
        }
    }

    public TravelTipsResponse getTravelTips(String countryCode) {
        if (countryCode == null) return null;
        return travelTipsMap.get(countryCode.toUpperCase());
    }

    public SafetyAlertsResponse getSafetyAlerts(String countryCode) {
        if (countryCode == null) return null;
        return safetyAlertsMap.get(countryCode.toUpperCase());
    }
}
