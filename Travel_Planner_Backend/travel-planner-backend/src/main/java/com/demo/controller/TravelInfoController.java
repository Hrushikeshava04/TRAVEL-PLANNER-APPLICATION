package com.demo.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.demo.dto.SafetyAlertsResponse;
import com.demo.dto.TravelTipsResponse;
import com.demo.dto.VisaRequirementResponse;
import com.demo.service.TravelInfoService;
import com.demo.service.VisaService;

@RestController
@RequestMapping("/api/travel")
@CrossOrigin(origins = "http://localhost:3000")
public class TravelInfoController {

    @Autowired
    private VisaService visaService;
    @Autowired
    private TravelInfoService travelInfoService;

    @GetMapping("/visa")
    public ResponseEntity<VisaRequirementResponse> getVisaRequirement(
            @RequestParam String nationality,
            @RequestParam String destination
    ) {
        VisaRequirementResponse response = visaService.getVisaRequirement(nationality, destination);
        return ResponseEntity.ok(response);
    }
    @GetMapping("/tips")
    public ResponseEntity<TravelTipsResponse> getTravelTips(@RequestParam String countryCode) {
        TravelTipsResponse tips = travelInfoService.getTravelTips(countryCode);
        if (tips == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(tips);
    }

    @GetMapping("/safety-alerts")
    public ResponseEntity<SafetyAlertsResponse> getSafetyAlerts(@RequestParam String countryCode) {
        SafetyAlertsResponse alerts = travelInfoService.getSafetyAlerts(countryCode);
        if (alerts == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(alerts);
    }
}
