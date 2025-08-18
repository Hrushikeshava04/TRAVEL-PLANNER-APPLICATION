// com.demo.dto.NotificationPreferencesDTO.java
package com.demo.dto;

import lombok.Data;

@Data
public class NotificationPreferencesDTO {
    private boolean flightUpdates;
    private boolean weatherAlerts;
    private boolean groupActivity;
}
