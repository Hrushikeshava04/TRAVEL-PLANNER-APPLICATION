package com.demo.dto;

import java.time.LocalDateTime;
import java.util.Map;

import com.demo.model.Booking; // ✅ Use your own Booking entity
import com.fasterxml.jackson.core.type.TypeReference; // ✅ Correct Jackson TypeReference
import com.fasterxml.jackson.databind.ObjectMapper;

import lombok.Data;

@Data
public class BookingResponse {
    private Long id;
    private String type;
    private LocalDateTime bookingDate;
    private Map<String, String> details;

    // Constructor
    public BookingResponse(Booking booking) {
        this.id = booking.getId();
        this.type = booking.getType();
        this.bookingDate = booking.getBookingDate();
        try {
            ObjectMapper mapper = new ObjectMapper();
            this.details = mapper.readValue(booking.getDetails(), new TypeReference<>() {});
        } catch (Exception e) {
            this.details = Map.of("error", "Invalid details format");
        }
    }
}
