package com.demo.dto;

import lombok.Data;

@Data
public class HotelSearchRequest {
    private String cityCode;
    private String checkInDate;
    private String checkOutDate;
    private int roomQuantity;
    private int adults;
    // getters and setters
}

