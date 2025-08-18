package com.demo.dto;

import com.demo.model.Booking;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class HotelBookingResponse {
    private Long id;
    private String type;
    private String hotelName;
    private String city;
    private String checkInDate;
    private String checkOutDate;
    private int guests;
    private LocalDateTime bookingDate; // ✅ Add this

    public HotelBookingResponse(Booking booking) {
        this.id = booking.getId();
        this.type = booking.getType();
        this.bookingDate = booking.getBookingDate(); // ✅ Include booking date

        if ("hotel".equals(booking.getType())) {
            try {
                ObjectMapper mapper = new ObjectMapper();
                HotelDetails details = mapper.readValue(booking.getDetails(), HotelDetails.class);
                this.hotelName = details.getHotelName();
                this.city = details.getCity();
                this.checkInDate = details.getCheckInDate();
                this.checkOutDate = details.getCheckOutDate();
                this.guests = details.getGuests();
            } catch (Exception e) {
                e.printStackTrace();
            }
        }
    }

    @Data
    private static class HotelDetails {
        private String hotelName;
        private String city;
        private String checkInDate;
        private String checkOutDate;
        private int guests;
    }
}
