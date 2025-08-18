package com.demo.dto;

public class NotificationPreferencesDTO {
    private boolean flightUpdates;
    private boolean weatherAlerts;
    private boolean groupActivity;

    public NotificationPreferencesDTO() {}

    public NotificationPreferencesDTO(boolean flightUpdates, boolean weatherAlerts, boolean groupActivity) {
        this.flightUpdates = flightUpdates;
        this.weatherAlerts = weatherAlerts;
        this.groupActivity = groupActivity;
    }

    public boolean isFlightUpdates() {
        return flightUpdates;
    }

    public void setFlightUpdates(boolean flightUpdates) {
        this.flightUpdates = flightUpdates;
    }

    public boolean isWeatherAlerts() {
        return weatherAlerts;
    }

    public void setWeatherAlerts(boolean weatherAlerts) {
        this.weatherAlerts = weatherAlerts;
    }

    public boolean isGroupActivity() {
        return groupActivity;
    }

    public void setGroupActivity(boolean groupActivity) {
        this.groupActivity = groupActivity;
    }
}
