package com.demo.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class ShareTripRequest {

    @NotNull
    private Long tripId;

    @NotBlank
    private String usernameOrEmailToShareWith;

    // Getters and Setters
    public Long getTripId() {
        return tripId;
    }

    public void setTripId(Long tripId) {
        this.tripId = tripId;
    }

    public String getUsernameOrEmailToShareWith() {
        return usernameOrEmailToShareWith;
    }

    public void setUsernameOrEmailToShareWith(String usernameOrEmailToShareWith) {
        this.usernameOrEmailToShareWith = usernameOrEmailToShareWith;
    }
}
