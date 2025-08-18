package com.demo.service;

import com.demo.dto.VisaRequirementResponse;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class VisaService {

    private static final String BASE_URL = "https://rough-sun-2523.fly.dev/visa/";

    public VisaRequirementResponse getVisaRequirement(String nationalityCode, String destinationCode) {
        RestTemplate restTemplate = new RestTemplate();
        String url = BASE_URL + nationalityCode + "/" + destinationCode;
        return restTemplate.getForObject(url, VisaRequirementResponse.class);
    }
}
