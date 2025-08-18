package com.demo.dto;

import com.demo.model.Booking;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class FlightBookingResponse {
    private Long id;
    private String type;
    private String airline;
    private String origin;
    private String destination;
    private String departureDate;
    private String departureTime;
    private String arrivalTime;
    private LocalDateTime bookingDate; // ✅ Add this

    public FlightBookingResponse(Booking booking) {
        this.id = booking.getId();
        this.type = booking.getType();
        this.bookingDate = booking.getBookingDate(); // ✅ Include booking date

        if ("flight".equals(booking.getType())) {
            try {
                ObjectMapper mapper = new ObjectMapper();
                FlightDetails details = mapper.readValue(booking.getDetails(), FlightDetails.class);
                this.airline = details.getAirline();
                this.origin = details.getOrigin();
                this.destination = details.getDestination();
                this.departureDate = details.getDepartureDate();
                this.departureTime = details.getDepartureTime();
                this.arrivalTime = details.getArrivalTime();
            } catch (Exception e) {
                e.printStackTrace();
            }
        }
    }

    @Data
    private static class FlightDetails {
        private String airline;
        private String origin;
        private String destination;
        private String departureDate;
        private String departureTime;
        private String arrivalTime;
    }
}
