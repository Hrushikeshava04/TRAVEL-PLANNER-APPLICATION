package com.demo.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

public class AmadeusTokenResponse {

    @JsonProperty("access_token")
    private String accessToken;

    @JsonProperty("expires_in")
    private int expiresIn;

    // Getter for accessToken
    public String getAccessToken() {
        return accessToken;
    }

    // Setter for accessToken
    public void setAccessToken(String accessToken) {
        this.accessToken = accessToken;
    }

    // Getter for expiresIn
    public int getExpiresIn() {
        return expiresIn;
    }

    // Setter for expiresIn
    public void setExpiresIn(int expiresIn) {
        this.expiresIn = expiresIn;
    }
}
