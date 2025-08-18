package com.demo.dto;

import java.util.List;
import lombok.Data;

@Data
public class SafetyAlertsResponse {
    private List<String> alerts;
}
