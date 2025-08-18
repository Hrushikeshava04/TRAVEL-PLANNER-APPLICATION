package com.demo.dto;

import lombok.Data;

@Data

public class HotelBookingRequest {
    private String hotelName;
    private String location;
    private String checkInDate;
    private String checkOutDate;

    // Getters and Setters
}

