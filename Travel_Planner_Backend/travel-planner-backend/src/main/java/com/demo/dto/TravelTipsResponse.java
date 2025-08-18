package com.demo.dto;

import java.util.List;
import lombok.Data;

@Data
public class TravelTipsResponse {
    private List<String> culturalDos;
    private List<String> culturalDonts;
    private List<String> localLaws;
}

